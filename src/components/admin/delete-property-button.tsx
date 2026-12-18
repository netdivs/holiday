"use client";

import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteUploadedPropertyAction } from "@/lib/actions/admin";

export function DeletePropertyButton({ slug, title }: { slug: string; title: string }) {
  return (
    <>
      <form id="delete-uploaded-property" action={deleteUploadedPropertyAction} className="hidden">
        <input type="hidden" name="slug" value={slug} />
      </form>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-red-800/25 px-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-red-800 transition-colors hover:border-red-800 hover:bg-red-800 hover:text-ivory"
          >
            <Trash2 className="size-3" aria-hidden="true" />
            Delete
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this residence?</AlertDialogTitle>
            <AlertDialogDescription>
              {title} and its uploaded photographs will be removed from the website. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep residence</AlertDialogCancel>
            <AlertDialogAction
              type="submit"
              form="delete-uploaded-property"
              variant="destructive"
            >
              Delete residence
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
