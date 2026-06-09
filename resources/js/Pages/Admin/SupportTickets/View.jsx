import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router } from "@inertiajs/react";
import { useEffect } from "react";

export default function View({ ticket, replies }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        message: "",
    });

    const updateStatus = (status) => {
        router.put(
            route("admin.support-tickets.update-status", ticket.id),
            { status },
            {
                preserveScroll: true,
                onSuccess: () => {
                    console.log("Status updated");
                },
            }
        );
    };

    const submitReply = (e) => {
        e.preventDefault();

        post(route("admin.support-tickets.reply", ticket.id), {
            preserveScroll: true,
            onSuccess: () => {
                reset("message");
            },
        });
    };

    useEffect(() => {
        const el = document.getElementById("reply-scroll");
        el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }, [replies]);

    return (
        <>
            <PageMeta title={`Ticket #${ticket.ticket_id}`} />
               <PageBreadcrumb
                    pageList="Support Tickets"
                    pageTitle="Ticket Reply"
                    url="/admin/support-tickets"
                    homeUrl="/admin/dashboard"
                  />

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3 ">
                {/* LEFT: Conversation */}
                <div className="xl:col-span-2 bg-white rounded-xl shadow-sm rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                    {/* Header */}
                    <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
                        <div>
                            <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">
                                Ticket #{ticket.ticket_id} – {ticket.subject}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {ticket.created_at_formatted}
                            </p>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="relative px-6 py-7">
                        <div id="reply-scroll" className="custom-scrollbar h-[calc(68vh-162px)] space-y-7 divide-y divide-gray-200 overflow-y-auto pr-2 dark:divide-gray-800">
                            {replies.map((reply) => (
                                <div key={reply.id} className="mb-6 border-b pb-6 last:border-none">

                                    {/* Header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={reply.replyable?.avatar || "/images/default-user.png"}
                                                className="h-10 w-10 shrink-0 rounded-full"
                                                alt="avatar"
                                            />

                                            <div>
                                                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                                    {reply.replyable?.name ?? "System"}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                                    {reply.replyable?.role ?? "support"}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Reply Time */}
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {reply.created_at_formatted}
                                        </p>
                                    </div>

                                    {/* Message */}
                                    <div className="mt-5">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {reply.message}
                                        </p>
                                    </div>

                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Reply Box */}
                    <form onSubmit={submitReply} className="p-5 border-t">
                        <div className="mx-auto max-h-[162px] w-full rounded-2xl border border-gray-200 shadow-xs dark:border-gray-800 dark:bg-gray-800">
                            <textarea
                                value={data.message}
                                onChange={(e) => setData("message", e.target.value)}
                                placeholder="Type your reply here..."
                                rows={4}
                                className="h-20 w-full resize-none border-none bg-transparent p-5 font-normal text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0 dark:text-white"
                            />
                             </div>
                            {errors.message && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.message}
                                </p>
                            )}


                        <div className="flex items-center justify-end mt-4">


                            <button
                                type="submit"
                                disabled={processing}
                                className="px-5 text-right py-2 text-sm text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
                            >
                                Reply
                            </button>
                        </div>
                    </form>
                </div>

                {/* RIGHT: Ticket Details */}
                <div className="xl:col-span-1 2xl:col-span-3">
                    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                        <div className="border-b border-gray-200 px-6 py-5 dark:border-gray-800">
                            <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">Ticket Details</h3>
                        </div>

                        <ul className="divide-y divide-gray-100 px-6 py-3 dark:divide-gray-800">
                            <li className="grid grid-cols-1 gap-2 py-2.5">
                                <label className="text-sm text-gray-500 dark:text-gray-400">Status <span className="text-red-500">*</span></label>
                                <div className="relative z-20 bg-transparent">
                                    <select
                                        value={ticket.status ?? ""}
                                        onChange={(e) => updateStatus(e.target.value)}
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 z-20 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    >
                                        <option value="">Select Status</option>
                                        <option value="solved">Solved</option>
                                        <option value="pending">Pending</option>
                                        <option value="rejected">Rejected</option>
                                    </select>

                                    <span
                                        className="absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                                        <svg
                                            className="stroke-current"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                                                stroke=""
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round" />
                                        </svg>
                                    </span>
                                </div>
                            </li>
                            <Detail label="Customer" value={ticket?.ticketable?.name} />
                            <Detail label="Email" value={ticket?.ticketable?.email} />
                            <Detail label="Ticket ID" value={`#${ticket.ticket_id}`} />
                            <Detail label="Category" value={ticket.type} />
                            <Detail label="Created" value={ticket.created_at_formatted} />
                            <div className="grid grid-cols-2 gap-5 py-2.5">
                                <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
                                <span className="text-sm text-gray-700 dark:text-gray-400 ">
                                    <span className={`dark:bg-blue-light-500/15 dark:text-blue-light-500 text-theme-xs text-blue-light-500 inline-block rounded-full px-2 py-0.5 font-medium ${ticket.status === "solved"
                                        ? "bg-green-100 text-green-600"
                                        : "bg-orange-100 text-orange-600"
                                        }`}>{ticket.status}</span>
                                </span>
                            </div>
                        </ul>

                    </div>
                </div>
            </div>
        </>
    );
}

function Detail({ label, value }) {
    return (
        <li className="grid grid-cols-2 gap-5 py-2.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
            <span className="text-sm text-gray-700 dark:text-gray-400">{value}</span>
        </li>
    );
}

View.layout = (page) => <AppLayout>{page}</AppLayout>;
