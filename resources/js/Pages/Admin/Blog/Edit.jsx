import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import IntlTelInput from 'react-intl-tel-input-2';
import 'react-intl-tel-input-2/dist/main.scss';
import { useState } from 'react';
import ImageUpload from '@/Components/ImageUpload';
import { TagsInput } from '@/Components/TagsInput';
import SeoInformation from "@/Components/SeoInformation";
import CkEditorInput from '@/Components/input/CkEditorInput';
import MultiSelectInput from "@/Components/input/MultiSelectInput";
import Label from "@/Components/form/Label";
import Input from "@/Components/form/input/InputField";
import TextArea from "@/Components/form/input/TextArea";

export default function Edit({ blogs }) {
  const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
    title:blogs.title || '',
    url:blogs.url || '',
    author_name:blogs.author_name || '',
    short_description:blogs.short_description || '',
    description: blogs.description || '',
    image: null,
    tags: [],
    meta_title:blogs.meta_title || '',
    meta_description:blogs.meta_description || '',
    meta_keywords:blogs.meta_keywords || '',
  });

  const [tagInput, setTagInput] = useState('');
  const [preview, setPreview] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    post(route("admin.blog.update",blogs));
  };

  const addTag = () => {
    if (tagInput && !data.tags.includes(tagInput)) {
      setData('tags', [...data.tags, tagInput]);
      setTagInput('');
    }
  };


  const removeTag = (tag) => {
    setData('tags', data.tags.filter(t => t !== tag));
  };




  return (
    <>
      <PageMeta title="Edit Blog" />
      <PageBreadcrumb
        pageList="Blogs"
        pageTitle="Edit Blog"
        url={`/admin/blogs`}
        homeUrl="/admin/dashboard"
      />

      <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* LEFT SIDE */}
        <div className="xl:col-span-2 space-y-6">
          <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-6">
            <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">Blog Information</h3>


            {/* Landmark */}
           <div className="sm:col-span-1 mb-4">
                <Label>
                  Title<span className="text-error-500">*</span>
                </Label>
                <Input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={data.title}
                  onChange={(e) => {
                    setData("title", e.target.value);
                    clearErrors("title");
                  }}
                  error={!!errors.title}
                    hint={errors.title}
                  placeholder="Enter your title"
                />
              </div>
              <div className="sm:col-span-1 mb-4">
                <Label>
                  URL
                </Label>
                <Input
                  type="url"
                  id="url"
                  name="url"
                  value={data.url}
                  onChange={(e) => {
                    setData("url", e.target.value);
                    clearErrors("url");
                  }}
                  error={!!errors.url}
                    hint={errors.url}
                  placeholder="Enter your url"
                />
              </div>
              <div className="sm:col-span-1 mb-4">
                <Label>
                  Short Description<span className="text-error-500">*</span>
                </Label>
                <TextArea
                  type="text"
                  id="short_description"
                  name="short_description"
                  required
                  value={data.short_description}   // ✅ missing — add this
                    onChange={(value) => {
                        setData("short_description", value);
                        clearErrors("short_description");
                    }}
                  error={!!errors.short_description}
                    hint={errors.short_description}
                  placeholder="Enter your short description"
                />
              </div>

              <div className="sm:col-span-1 mb-4">
                <Label>
                  Author Name
                </Label>
                <Input
                  type="text"
                  id="author_name"
                  name="author_name"
                  value={data.author_name}
                  onChange={(e) => {
                    setData("author_name", e.target.value);
                    clearErrors("author_name");
                  }}
                  error={!!errors.author_name}
                    hint={errors.author_name}
                  placeholder="Enter your author name"
                />
              </div>
            <CkEditorInput
              label="Description"
              required
              value={data.description}
              onChange={(value) => {
                setData('description', value);
                clearErrors('description');
              }}
              error={errors.description}
            />
          </div>

          <SeoInformation
            data={data}
            setData={setData}
            errors={errors}
          />

        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          <ImageUpload
            title="Blog Image"
            preview={preview}
            onChange={(e) => {
              setPreview(URL.createObjectURL(e.target.files[0]));
              setData('image', e.target.files[0]);
            }}
          />


          <TagsInput
            tags={data.tags}
            setTags={(tags) => setData('tags', tags)}
          />

          <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="rounded-xl  p-6 ">
              <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                Quick Actions
              </h3>

              <button
                type="submit"
                disabled={processing}
                className="mb-3 w-full rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
              >
                {processing ? "Updating..." : "Update Blog"}
              </button>

              <button
                type="button"
                onClick={() => router.visit(route("admin.blog.index"))}
                className="w-full rounded-lg border px-4 py-2 text-sm text-gray-700 dark:text-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>


      </form>

    </>
  );
}

Edit.layout = (page) => <AppLayout>{page}</AppLayout>;
