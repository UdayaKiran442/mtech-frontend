import { fetchCodebotChatsAPI } from "@/actions/codebot.actions";
import { SquareTerminal } from "lucide-react";
import { CodebotChatsComponent } from "./CodebotChats";

export async function CodeBotLayoutComponent({ workspaceId, token }: { workspaceId: string; token: string }) {
    const codebotChatsResponse = await fetchCodebotChatsAPI({ workspaceId: workspaceId }, token);
    return (
        <div>
            <div className="flex justify-between w-full">
                <p className="text-text text-sm">Chats</p>
                <p className="text-text text-sm">+ New</p>
            </div>
            <div>
                <div>
                    {codebotChatsResponse.codebotChats.length > 0 ? (
                        codebotChatsResponse.codebotChats.map((chat) => (
                            <CodebotChatsComponent chat={chat} key={chat.codebotChatId} />
                        ))
                    ) : (
                        <p className="text-text text-sm mt-4">No chats found</p>
                    )}
                </div>
            </div>
        </div>
    )
}