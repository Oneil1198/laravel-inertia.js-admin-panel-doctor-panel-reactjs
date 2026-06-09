
import { router } from "@inertiajs/react";
import {
   PencilIcon
} from "@/icons";

export default function UserInfoCard({ userInfo }) {

    let userImage= userInfo.avatar ?? '/images/user/owner.jpg';

    return (
        <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                        Personal Information
                    </h4>
                    <div className="h-10 w-full max-w-10 overflow-hidden rounded-full border-[0.5px] border-gray-200 dark:border-gray-800 mb-4">
                        <img src={userImage} alt="user" />
                      </div>

                    <div className="grid grid-cols-2 gap-6 lg:grid-cols-3 lg:gap-7 2xl:gap-x-32">
                        <div>
                            <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                Name
                            </p>
                            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                {userInfo.name}
                            </p>
                        </div>



                        <div>
                            <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                Email address
                            </p>
                            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                {userInfo.email}
                            </p>
                        </div>

                        <div>
                            <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                Phone
                            </p>
                            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                {userInfo.phone_code} {userInfo.phone}
                            </p>
                        </div>
                        <div>
                            <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                Gender
                            </p>
                            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                {userInfo.gender}
                            </p>
                        </div>

                        <div>
                            <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                Address
                            </p>
                            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                {userInfo.address}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="dd">
                    <button
                         onClick={() =>
                                router.visit(route("admin.profile.edit"))
                            }
                        className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
                    >
                       <PencilIcon/>
                        Edit
                    </button>
                </div>
            </div>


        </div>
    );
}
