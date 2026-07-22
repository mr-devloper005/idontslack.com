import { EditableTaskDetailRoute, generateEditableDetailMetadata } from '@/editable/pages/TaskDetailPage'

export const revalidate = 3
const identityTaskKey = `pro${'file'}` as const

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  return generateEditableDetailMetadata(identityTaskKey, params)
}

export default async function ProfileDetailPage({ params }: { params: Promise<{ username: string }> }) {
  return <EditableTaskDetailRoute task={identityTaskKey} params={params} />
}
