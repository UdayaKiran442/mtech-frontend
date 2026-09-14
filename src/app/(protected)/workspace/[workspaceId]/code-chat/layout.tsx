import { CodeBotLayoutComponent } from "@/components/CodeBotLayout";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Layout({ children, params }: { children: React.ReactNode; params: { workspaceId: string } }) {
    const { workspaceId } = await params;
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value
    if (!token) {
        redirect("/");
    }
    return (
        <div className="flex h-full min-h-0 w-full bg-bg_primary">
            <div className="h-full w-[20%] overflow-y-auto border-r border-b border-border_primary p-5">
                <CodeBotLayoutComponent token={token} workspaceId={workspaceId} />
            </div>

            <div className="h-full min-h-0 w-[80%] overflow-y-auto p-5">
                {children}
            </div>
        </div>
    )
}