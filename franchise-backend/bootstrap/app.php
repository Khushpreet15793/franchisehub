<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Here we register all the middleware for the application and withoit registering middleware, the application will not be able to handle requests and responses properly through middleware.

        // 1. group middleware for web routes-runs on every single routes globally
        // 2. middleware groups bundles multiple middleware under one key
        // 3. Assigning Middleware to routes - you can attach middleware directly in routes/web.php or routes/web.php using it's class name or registred aliases.

        //     $middleware->web(append: [
        //     HandleInertiaRequests::class,
        //     AddLinkHeadersForPreloadedAssets::class,
        // ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
