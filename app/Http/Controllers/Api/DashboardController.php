<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DashboardService;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    protected DashboardService $service;

    public function __construct(DashboardService $service)
    {
        $this->service = $service;
    }

    public function summary(Request $request)
    {
        return response()->json(
            $this->service->summary($request->all())
        );
    }

    public function revenueTrend(Request $request)
    {
        return response()->json(
            $this->service->revenueTrend($request->all())
        );
    }

    public function topItems(Request $request)
    {
        return response()->json(
            $this->service->topItems($request->all())
        );
    }

    public function distribution(Request $request)
    {
        return response()->json(
            $this->service->distribution($request->all())
        );
    }

    public function transactions(Request $request)
    {
        return response()->json(
            $this->service->transactions($request->all())
        );
    }
}
