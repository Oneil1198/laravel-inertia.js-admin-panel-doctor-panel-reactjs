import { useRef } from 'react';


export default function ImageUpload({ onChange, preview, title }) {
    const inputRef = useRef();

    const onDragOver = (e) => {
        e.preventDefault();
    };

    const onDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (!file) return;

        // create a fake event to reuse onChange
        onChange({
            target: { files: [file] }
        });
    };


    return (
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className='px-5 py-4 sm:px-6 sm:py-5'>
                <h3 className="text-base font-medium text-gray-800 dark:text-white/90">{title}</h3>
            </div>
            <div className='space-y-6 border-t border-gray-100 p-5 sm:p-6 dark:border-gray-800'>
                <div
                    onClick={() => inputRef.current.click()}
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center transition-colors cursor-pointer hover:border-brand-400"
                >
                    {preview ? (
                        <img src={preview} className="mx-auto max-h-40 rounded-lg" />
                    ) : (
                        <div className="space-y-3">
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                            </svg>                                        <div className="text-gray-700 dark:text-gray-300">
                                <span>Click to upload or drag and drop</span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, GIF up to 2MB</p>
                        </div>
                    )}
                </div>


                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={onChange}
                />
            </div>
        </div>
    );
}