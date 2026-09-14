"use client";

import { ICodebotChatMessage } from "@/types/types";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function CodebotChatMessagesComponent({ codebotChatMessages }: { codebotChatMessages: ICodebotChatMessage[] }) {
    return (
        <div className="flex flex-col gap-4 p-4">
            {codebotChatMessages.length > 0 ? (
                codebotChatMessages.map((message) => (
                    <div key={message.codebotMessageId} className="flex flex-col gap-3">
                        {/* User Message */}
                        <div className="flex justify-end">
                            <div className="bg-blue-500 text-white rounded-lg px-4 py-2 max-w-xs md:max-w-md lg:max-w-lg wrap-break-word">
                                <p className="text-sm">{message.prompt}</p>
                            </div>
                        </div>

                        {/* Bot Message */}
                        <div className="flex justify-start">
                            <div className="bg-bg_secondary text-text rounded-lg px-4 py-2 max-w-xs md:max-w-md lg:max-w-lg wrap-break-word">
                                <Markdown remarkPlugins={[remarkGfm]}>
                                    {message.response}
                                </Markdown>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <p className="text-text text-sm text-center mt-8">No messages found</p>
            )}
        </div>
    )
}