<?php

namespace App\Mail;

use App\Models\FranchiseApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Throwable;

class FranchiseApplicationStatusMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public array $applicationDetails;
    public string $status;
    public ?string $rejectionReason;
    public ?string $invitationUrl;
    public int $tries = 5;
    public array $backoff = [60, 300, 900, 1800];
    public int $timeout = 60;

    public function __construct(
        FranchiseApplication $application,
        string $status,
        ?string $rejectionReason = null,
        ?string $invitationUrl = null
    ) {
        $this->applicationDetails = [
            'id' => $application->id,
            'name' => $application->name,
            'email_id' => $application->email_id,
            'business_name' => $application->business_name,
            'site_location' => $application->site_location,
            'city' => $application->city,
            'state' => $application->state,
            'category' => $application->category,
        ];

        $this->status = $status;
        $this->rejectionReason = $rejectionReason;
        $this->invitationUrl = $status === 'approved'
            ? $invitationUrl
            : null;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->status === 'approved'
                ? 'Congratulations! Your Franchise Application Has Been Approved'
                : 'Update Regarding Your Franchise Application'
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.franchise-application-status',
            with: [
                'application' => $this->applicationDetails,
                'status' => $this->status,
                'rejectionReason' => $this->rejectionReason,
                'invitationUrl' => $this->invitationUrl,
            ],
        );
    }

    public function failed(Throwable $exception): void
    {
        Log::error('Franchise application status email permanently failed.', [
            'application_id' => $this->applicationDetails['id'],
            'recipient' => $this->applicationDetails['email_id'],
            'status' => $this->status,
            'error' => $exception->getMessage(),
        ]);
    }
}
