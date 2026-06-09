<?php

namespace App\Http\Controllers\Admin\SupportTickets;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\SupportTicket;

class SupportTicketController extends Controller
{
    public function index(Request $request)
    {
        $query = SupportTicket::query();

        // Search
        if ($request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('subject', 'like', "%{$search}%")
                    ->orWhereHas('ticketable', function ($q2) use ($search) {
                        $q2->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        // Status filter
        if ($request->status && strtolower($request->status) !== 'all') {
            $query->where('status', $request->status);
        }

        $tickets = $query
            ->latest()
            ->paginate(10)
            ->withQueryString();


        $totalTickets   = SupportTicket::count();
        $solvedTickets  = SupportTicket::where('status', 'Solved')->count();
        $pendingTickets = SupportTicket::where('status', 'Pending')->count();
        $rejectedTickets = SupportTicket::where('status', 'Rejected')->count();

        return Inertia::render('Admin/SupportTickets/Index', [
            'title'   => 'Support Tickets',
            'tickets' => $tickets,
            'filters' => $request->only('search', 'status'),
            'totalTickets'   => $totalTickets,
            'solvedTickets'  => $solvedTickets,
            'pendingTickets' => $pendingTickets,
            'rejectedTickets'=>$rejectedTickets
        ]);
    }

    public function view($id)
    {
        $ticket = SupportTicket::with('ticketable')
            ->findOrFail($id);
        if ($ticket) {
            return Inertia::render('Admin/SupportTickets/View', [
                'title'   => 'Support Tickets',
                'ticket'  => $ticket,
                'replies' => $ticket->replies()
                    ->with('replyable')
                    ->get(),
            ]);
        }
    }
    public function reply(Request $request, $id)
    {
        $request->validate([
            'message' => ['required', 'string', 'min:2'],
        ]);

        $ticket = SupportTicket::findOrFail($id);

        $ticket->replies()->create([
            'message' => $request->message,
            'replyable_id' => auth('admin')->id(),
            'replyable_type' => get_class(auth('admin')->user()),
        ]);

        return back()->with('success', 'Reply sent successfully.');
    }
    public function update_status(Request $request, SupportTicket $ticket)
    {
        $request->validate([
            'status' => 'required|in:pending,solved,rejected',
        ]);

        $ticket->update([
            'status' => $request->status,
        ]);

        return back()->with('success', 'Ticket status updated successfully.');
    }
}
