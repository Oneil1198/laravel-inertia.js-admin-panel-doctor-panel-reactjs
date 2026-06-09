import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

export default function CkEditorInput({
    label,
    value,
    onChange,
    error,
    required = false,
}) {
    return (
        <div className="mb-4" >
            {label && (
                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <CKEditor
                editor={ClassicEditor}
                className="dark:text-gray-400"
                data={value}
                config={{
                    toolbar: [
                        'heading', '|',
                        'bold', 'italic', 'underline', 'link',
                        'bulletedList', 'numberedList',
                        'blockQuote', '|',
                        'undo', 'redo'
                    ],
                }}
                onChange={(event, editor) => {
                    onChange(editor.getData());
                }}
            />

            {error && (
                <p className="mt-2 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
}
