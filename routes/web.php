<?php

use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'index'])->name('portfolio.index');

Route::post('/calificar', [PortfolioController::class, 'rate'])
    ->middleware('throttle:10,1')
    ->name('portfolio.rate');

Route::post('/contacto', [PortfolioController::class, 'contact'])
    ->middleware('throttle:5,1')
    ->name('portfolio.contact');
