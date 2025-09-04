<?php
namespace App\Http\Controllers\ResidentUser;

use App\Http\Controllers\Controller;
use App\Models\Admin\Announcements;
use App\Models\Admin\Resident;
use App\Models\ResidentUser\Complaint;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = $this->getAdvancedStats();

        return Inertia::render('ResidentUser/Dashboard', [
            'stats' => $stats,
        ]);
    }

    private function getAdvancedStats()
    {
        return [
            'total_residents'      => Resident::count(),
            'male_residents'       => Resident::where('gender', 'male')->count(),
            'female_residents'     => Resident::where('gender', 'female')->count(),
            'residents_by_zone'    => Resident::selectRaw('zone, COUNT(*) as count')
                ->groupBy('zone')
                ->pluck('count', 'zone'),
            'average_age'          => round(Resident::avg('age'), 1),
            'total_announcements'  => Announcements::count(),
            'latest_announcements' => Announcements::latest()->take(3)->get(),
            'pending_complaints'   => Complaint::where('status', 'pending')->count(),

            'recent_activities'    => $this->getRecentActivities(),

        ];
    }

    private function getRecentActivities()
    {
        $activities = [];

        // Last 3 residents
        $recentResidents = Resident::latest()
            ->take(3)
            ->get(['first_name', 'last_name', 'created_at']);

        foreach ($recentResidents as $resident) {
            $activities[] = [
                'title'       => 'New Resident Added',
                'description' => $resident->first_name . ' ' . $resident->last_name . ' was added to the resident of Barangay',
                'time'        => $resident->created_at->diffForHumans(),
            ];
        }

        // TODO: Add more (announcements, complaints, etc.)

        return $activities;
    }
}
