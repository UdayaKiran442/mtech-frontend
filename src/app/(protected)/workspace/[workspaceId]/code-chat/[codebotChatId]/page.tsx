import { fetchCodebotChatMessagesAPI } from "@/actions/codebot.actions";
import { CodebotChatMessagesComponent } from "@/components/CodebotChatMessages";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function CodebotChatMessages({ params }: { params: Promise<{ workspaceId: string; codebotChatId: string }> }) {
    const { codebotChatId, workspaceId } = await params;
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value
    if (!token) {
        redirect("/");
    }
    const messagesResponse = await fetchCodebotChatMessagesAPI({ codebotChatId, workspaceId}, token);
    if (!messagesResponse.success) {
        
    }
    return (
        <div className="h-full min-h-0">
            <CodebotChatMessagesComponent codebotChatMessages={messagesResponse["codebotChatMessages"]}  />
        </div>
    )
}