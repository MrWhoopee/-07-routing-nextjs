import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NotesPreviewClient from "./NotesPreview.client";

interface NotesPreviewPageProps {
  params: Promise<{ id: string }>;
}

export default async function NotesPreviewPage({
  params,
}: NotesPreviewPageProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesPreviewClient />
    </HydrationBoundary>
  );
}
