<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FranchiseHub Application Update</title>
</head>

<body style="margin:0; padding:0; background-color:#F5F6F0; font-family:Arial, Helvetica, sans-serif; color:#454A40;">

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
           style="padding:35px 12px; background-color:#F5F6F0;">

        <tr>
            <td align="center">

                <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
                       style="max-width:600px; background-color:#FFFFFF; border-radius:12px; overflow:hidden;">

                    <!-- Header -->
                    <tr>
                        <td style="background-color:#496B50; padding:25px 30px; text-align:center;">
                            <h1 style="margin:0; color:#FFFFFF; font-size:25px;">
                                FranchiseHub
                            </h1>
                            <p style="margin:8px 0 0; color:#E7EEE4; font-size:13px;">
                                Your Franchise Journey Starts Here
                            </p>
                        </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                        <td style="padding:35px 30px;">

                            <p style="font-size:15px; margin-top:0;">
                                Dear {{ $application['name'] }},
                            </p>

                            
                            @if($status === 'approved')

                                <h2 style="color:#496B50; font-size:23px;">
                                    Congratulations!
                                </h2>

                                <p style="font-size:15px; line-height:1.7;">
                                    We are pleased to inform you that your franchise
                                    application has been
                                    <strong style="color:#496B50;">approved</strong>.
                                </p>

                                <p style="font-size:15px; line-height:1.7;">
                                    Your next step is to create your FranchiseHub account.
                                    Use the button below to accept your invitation and
                                    set up your login credentials.
                                </p>

                                @if($invitationUrl)

                                    <table width="100%" cellpadding="0" cellspacing="0"
                                        role="presentation" style="margin:30px 0;">
                                        <tr>
                                            <td align="center">
                                                <a href="{{ $invitationUrl }}"
                                                style="display:inline-block;
                                                        background-color:#496B50;
                                                        color:#FFFFFF;
                                                        text-decoration:none;
                                                        padding:15px 30px;
                                                        border-radius:6px;
                                                        font-size:15px;
                                                        font-weight:bold;">
                                                    Accept Invitation
                                                </a>
                                            </td>
                                        </tr>
                                    </table>

                                    <p style="font-size:13px; line-height:1.7; color:#85877E;">
                                        This invitation link expires in 48 hours and can
                                        only be used once.
                                    </p>

                                    <p style="font-size:13px; line-height:1.7; color:#85877E;">
                                        If the button does not work, copy and paste this link
                                        into your browser:
                                        <br>
                                        <a href="{{ $invitationUrl }}"
                                        style="color:#496B50; word-break:break-all;">
                                            {{ $invitationUrl }}
                                        </a>
                                    </p>

                                @endif

                            @else

                                <h2 style="color:#A64B42; font-size:23px;">
                                    Application Update
                                </h2>

                                <p style="font-size:15px; line-height:1.7;">
                                    Thank you for your interest in FranchiseHub.
                                    After reviewing your application, we regret
                                    to inform you that it has not been approved
                                    at this time.
                                </p>

                                @if($rejectionReason)

                                    <table width="100%" cellpadding="0" cellspacing="0"
                                        role="presentation"
                                        style="background-color:#FFF5F3;
                                                border-left:4px solid #C66B60;
                                                margin:20px 0;">
                                        <tr>
                                            <td style="padding:16px;">
                                                <strong style="color:#A64B42;">
                                                    Reason for the decision
                                                </strong>

                                                <p style="margin-bottom:0; font-size:14px; line-height:1.7;">
                                                    {{ $rejectionReason }}
                                                </p>
                                            </td>
                                        </tr>
                                    </table>

                                @endif

                            @endif


                            <!-- Application details -->
                            <h3 style="font-size:16px; margin-top:30px;">
                                Application Details
                            </h3>

                            <table width="100%" cellpadding="10" cellspacing="0"
                                   role="presentation"
                                   style="border:1px solid #E8E8DF; font-size:14px;">

                                <tr>
                                    <td style="color:#85877E;">Application ID</td>
                                    <td align="right">
                                        #{{ $application['id'] }}
                                    </td>
                                </tr>

                                <tr>
                                    <td style="color:#85877E;">Business Name</td>
                                    <td align="right">
                                        {{ $application['business_name'] }}
                                    </td>
                                </tr>

                                <tr>
                                    <td style="color:#85877E;">Location</td>
                                    <td align="right">
                                        {{ $application['site_location'] }},
                                        {{ $application['city'] }}
                                    </td>
                                </tr>

                                <tr>
                                    <td style="color:#85877E;">Category</td>
                                    <td align="right">
                                        {{ ucfirst(str_replace('-', ' ', $application['category'])) }}
                                    </td>
                                </tr>

                                <tr>
                                    <td style="color:#85877E;">Status</td>
                                    <td align="right">
                                        <strong>
                                            {{ ucfirst($status) }}
                                        </strong>
                                    </td>
                                </tr>

                            </table>

                            <p style="font-size:14px; line-height:1.7; margin-top:25px;">
                                If you have any questions, please contact our
                                support team.
                            </p>

                            <p style="font-size:14px; margin-bottom:0;">
                                Regards,<br>
                                <strong>FranchiseHub Team</strong>
                            </p>

                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color:#F0F2E9; padding:20px 30px; text-align:center;">

                            <p style="font-size:12px; color:#85877E; margin:0;">
                                This is an automated notification from FranchiseHub.
                            </p>

                            <p style="font-size:12px; color:#85877E; margin:8px 0 0;">
                                © {{ date('Y') }} FranchiseHub. All rights reserved.
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>

    </table>

</body>
</html>
