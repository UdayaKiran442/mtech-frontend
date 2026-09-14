"use client";

import { ICodebotChat } from "@/types/types";
import { SquareTerminal } from "lucide-react";
import { useRouter } from "next/navigation";

export function CodebotChatsComponent({ chat }: { chat: ICodebotChat }) {
    const router = useRouter();
    function handleChatClick(chatId: string) {
        router.push(`/workspace/${chat.workspaceId}/code-chat/${chatId}`);        
    }
    return (
        <div key={chat.codebotChatId} onClick={() => handleChatClick(chat.codebotChatId)} className="flex gap-2 items-center mt-4 p-2 cursor-pointer bg-bg_secondary" >
            <SquareTerminal className="text-icon_primary" size={26} color="green" />
            <p key={chat.codebotChatId} className="text-text text-sm truncate">
                {chat.codebotChatName || `${chat.codebotChatId}`}
            </p>
        </div>
    )
}