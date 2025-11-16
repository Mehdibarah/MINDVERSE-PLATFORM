// Integrations API - mock implementations
// These are placeholder functions that can be replaced with real implementations

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock integration functions
const mockIntegration = async (name, params) => {
  await delay();
  console.log(`[Mock Integration] ${name} called with:`, params);
  return {
    success: true,
    message: `${name} executed successfully (mock)`,
    data: params,
  };
};

export const Core = {
  InvokeLLM: async (params) => {
    return mockIntegration("InvokeLLM", params);
  },

  SendEmail: async (params) => {
    return mockIntegration("SendEmail", params);
  },

  UploadFile: async (params) => {
    return mockIntegration("UploadFile", params);
  },

  GenerateImage: async (params) => {
    return mockIntegration("GenerateImage", params);
  },

  ExtractDataFromUploadedFile: async (params) => {
    return mockIntegration("ExtractDataFromUploadedFile", params);
  },

  CreateFileSignedUrl: async (params) => {
    return mockIntegration("CreateFileSignedUrl", params);
  },

  UploadPrivateFile: async (params) => {
    return mockIntegration("UploadPrivateFile", params);
  },
};

export const InvokeLLM = Core.InvokeLLM;
export const SendEmail = Core.SendEmail;
export const UploadFile = Core.UploadFile;
export const GenerateImage = Core.GenerateImage;
export const ExtractDataFromUploadedFile = Core.ExtractDataFromUploadedFile;
export const CreateFileSignedUrl = Core.CreateFileSignedUrl;
export const UploadPrivateFile = Core.UploadPrivateFile;
