<?php
namespace App\Http\Controllers\Admin;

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

        return Inertia::render('Admin/Dashboard', [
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
                ->pluck('count', 'zone')
                ->toArray(),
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

        // TODO: add more activities (announcements, complaints, etc.)

        // Sort by most recent (if needed)
        usort($activities, function ($a, $b) {
            return strcmp($b['time'], $a['time']);
        });

        return array_slice($activities, 0, 10);
    }
}
