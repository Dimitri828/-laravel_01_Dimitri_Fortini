<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('Homepage');
});

Route::get('/Annunci', function () {
    return view('Annunci');
});

Route::get('/ChiSiamo', function () {
    return view('ChiSiamo');
});