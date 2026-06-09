import { useRef } from "react";
export function TagsInput({ tags, setTags }) {
     const inputRef = useRef(null);
   const addTag = (value) => {
    const tag = value.trim();
    if (!tag) return;
    if (tags.includes(tag)) return;

    setTags([...tags, tag]);
    inputRef.current.value = "";
  };


    return (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="px-5 py-4 sm:px-6 sm:py-5">
                <h3 className="text-base font-medium text-gray-800 dark:text-white/90">Tags</h3>
            </div>
            <div>
                <div className="w-full border-t border-gray-100 p-5 sm:p-6 dark:border-gray-800  flex">
                    <input
                    ref={inputRef}
                        className="blog-tag-input dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                        placeholder="Type tag & press Enter"
                       
                    />
                    <button type="button"  onClick={() => addTag(inputRef.current.value)} class="bg-brand-500 hover:bg-brand-600 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white ml-3">Add</button>
                </div>

                <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap gap-2">
                    {tags.map((tag, i) => (
                        <span key={i} className="inline-flex items-center gap-1 rounded-full bg-pink-100 px-3 py-1 text-sm text-pink-800">
                            {tag}
                            <button onClick={() => setTags(tags.filter(t => t !== tag))} className="text-pink-600 hover:text-pink-800">×</button>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}