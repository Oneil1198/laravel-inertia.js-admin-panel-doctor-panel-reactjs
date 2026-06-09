const SeoInformation = ({ data, setData, errors }) => {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="px-5 py-4 sm:px-6 sm:py-5">
                <h4 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                    SEO Information
                </h4>

                {/* Meta Title */}
                <div className="mb-4">
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Meta Title
                    </label>
                    <input
                        type="text"
                        value={data.meta_title}
                        onChange={(e) => setData('meta_title', e.target.value)}
                        placeholder="Meta title for SEO"
                        className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                    />
                    {errors?.meta_title && (
                        <p className="text-xs text-red-500 mt-1">{errors.meta_title}</p>
                    )}
                </div>

                {/* Meta Description */}
                <div className="mb-4">
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Meta Description
                    </label>
                    <textarea
                        rows={4}
                        value={data.meta_description}
                        onChange={(e) => setData('meta_description', e.target.value)}
                        placeholder="Meta description for SEO"
                        className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                    />
                    {errors?.meta_description && (
                        <p className="text-xs text-red-500 mt-1">{errors.meta_description}</p>
                    )}
                </div>

                {/* Meta Keywords */}
                <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Meta Keywords
                    </label>
                    <input
                        type="text"
                        value={data.meta_keywords}
                        onChange={(e) => setData('meta_keyword', e.target.value)}
                        placeholder="keyword1, keyword2, keyword3"
                        className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                        Separate keywords with commas
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SeoInformation;
