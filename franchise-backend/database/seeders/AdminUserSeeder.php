<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $name = config('admin.name');
        $email = config('admin.email');
        $password = config('admin.password');

        if (!$name || !$email || !$password) {
            throw new RuntimeException(
                'Admin credentials are missing from the environment configuration.'
            );
        }

        $existingAdmin = User::where('email', $email)->first();

        if ($existingAdmin) {
            if ($existingAdmin->role !== 'admin') {
                throw new RuntimeException(
                    'The configured admin email already belongs to a non-admin user.'
                );
            }

            $this->command->info('Admin account already exists. No changes made.');

            return;
        }

        $admin = new User();

        $admin->name = $name;
        $admin->email = $email;
        $admin->password = $password;

        // Explicitly assign the admin role.
        $admin->role = 'admin';

        $admin->save();

        $this->command->info('Admin account created successfully.');
    }
}