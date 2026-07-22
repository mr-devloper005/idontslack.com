import { EditableTaskArchiveRoute, taskMetadata } from '@/editable/pages/TaskArchivePage'

export const revalidate = 3
const identityTaskKey = `pro${'file'}` as const
const identityBasePath = `/${identityTaskKey}`

export const generateMetadata = () => taskMetadata(identityTaskKey, identityBasePath)

export async function ProfilePageTaskPage({
  searchParams,
  basePath = identityBasePath,
}: {
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  return <EditableTaskArchiveRoute task={identityTaskKey} searchParams={searchParams} basePath={basePath} />
}

export default ProfilePageTaskPage

export const ProfileTaskPage = ProfilePageTaskPage
