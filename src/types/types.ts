// user api payload and response types

export type IGetUserProfileAPIResponse = {
    success: boolean,
    user: {
        userId: string,
        name: string,
        email: string,
        organisationId: string,
        isGithubConnected: boolean,
        githubUsername: string | null,
        githubInstallationId: string | null
    }
    workspace: {
        workspaceId: string,
        workspaceName: string,
        workspaceUrl: string,
        memberId: string,
        role: string
    }
}

export type SuccessResponse = {
    success: boolean,
    message?: string
}

export type ICreateOrganisationPayload = {
    orgName: string,
    orgSize: string,
    industry: string,
    orgLogoUrl: string | null
}

export type ICreateOrganisationResponse = SuccessResponse & {
    organisation: {
        organisationId: string,
        orgName: string,
        orgSize: string,
        industry: string,
        orgLogoUrl: string | null,
        adminId: string
    }
}

export type ICreateWorkspacePayload = {
    workspaceUrl: string,
    workspaceName: string,
    organisationId: string
}

export type ICreateWorkspaceResponse = SuccessResponse & {
    workspace: {
        workspaceId: string,
        workspaceName: string,
        workspaceUrl: string,
        organisationId: string,
        createdAt: Date,
        updatedAt: Date
    }
}

export type IWorkspaceView = "Chat" | "AI Assistant" | "Knowledge Base" | "Codebot"

export type IUserWorkspacesResponse = SuccessResponse & {
    workspaces: {
        workspaceId: string,
        workspaceName: string,
        workspaceUrl: string,
        memberId: string,
        role: string
    }[]
}

export type IActiveWorkspace = {
    workspaceId: string,
    workspaceName: string,
    workspaceUrl: string,
    memberId: string,
    role: string
}

export type IWorkspaceDocument = {
    key: string,
    url: string,
    size: number,
    lastModified: Date
    type: string
}

export type IWorkspaceMember = {
     memberId: string,
     workspaceId: string,
     userId: string,
     name: string,
     email: string,
     role: string
}

export type IFetchWorkspaceMembersResponse = SuccessResponse & {
    members: IWorkspaceMember[]
}

export type IMessage = {
    messageId: string,
    conversationId: string,
    senderId: string,
    text: string,
    createdAt: Date
}

export type IFetchChatHistoryResponse = SuccessResponse & {
    messages: IMessage[]
}

export type IUpdateUserPayload = {
	userId: string;
	name?: string;
	organisationId?: string;
	isGitHubConnected?: boolean;
	githubUsername?: string;
    githubInstallationId?: string;
};

export type IUpdateUserResponse = SuccessResponse;

export type IUploadDocumentToAWSResponse = SuccessResponse & {
    uploadLink: {
        key: string,
        url: string,
    }
}

export type IRepository = {
    id: string;
    node_id: string;
    name: string;
    full_name: string;
    private: boolean;
    owner: {
        login: string;
        id: number;
        node_id: string;
        avatar_url: string;
    };
}

export type IAccessibleRepositoriesResponse = SuccessResponse & {
    repositories: {
        total_count: number;
        repository_selection: string;
        repositories: IRepository[];
    }
}

export type IBranchesResponse = SuccessResponse & {
    branches: IBranch[];
}

export type IBranch = {
    name: string;
    commit: {
        sha: string;
        url: string;
    };
    protected: boolean;
    protection: {
        enabled: boolean,
        required_status_checks: {
            enforcement_level: string;
            contexts: string[];
            checks: string[];
        }
    },
    protection_url: string;
}

export type IParsedRepo = {
    repoName: string;
    branch: string;
    userId: string;
    createdAt: Date;
}

export type IParseRepoAPIResponse = SuccessResponse & {
    parsedRepo: IParsedRepo;
}

export type IRepoFile = {
	repoName: string;
    branch: string;
    fileName: string;
	filePath: string;
    createdAt: string;
    userId: string;
    parsedRepoId: number;
    owner: string;
};

export type ISubModule = {
    subModuleId: number;
    repoName: string;
    branch: string;
    subModuleName: string;
    subModulePath: string;
    moduleType: string;
    createdAt: string;
    userId: string;
    parsedRepoId: number;
    workspaceId: string;
    owner: string;
}

export type IKnowledgeBaseFile = {
    fileId: string;
    workspaceId: string;
    fileUrl: string;
    key: string;
    uploadedBy: string;
    uploadedAt: string;
}

export type ISearchFilesResponseAPI = SuccessResponse & {
    files: {
        repoFiles: IRepoFile[];
        knowledgeBaseFiles: IKnowledgeBaseFile[];
        subModules: ISubModule[];
    }
}

export type ICodebotChat = {
    codebotChatId: string;
    codebotChatName: string | null;
    workspaceId: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
}

export type IFetchCodebotChatsResponseAPI = SuccessResponse & {
    codebotChats: ICodebotChat[];
}

export type ICodebotChatMessage = {
    codebotMessageId: string;
    codebotChatId: string;
    prompt: string;
    response: string;
    createdAt: string;
}

export type IFetchCodebotChatMessagesResponseAPI = SuccessResponse & {
    codebotChatMessages: ICodebotChatMessage[];
}