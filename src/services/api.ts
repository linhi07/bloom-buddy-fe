import axios from 'axios';
import { FlowerDesignRequest, FlowerDesignResponse } from '../types';

const API_BASE_URL = '/api';

export const flowerApi = {
  generateDesign: async (request: FlowerDesignRequest): Promise<FlowerDesignResponse> => {
    try {
      const response = await axios.post<FlowerDesignResponse>(
        `${API_BASE_URL}/generate`,
        request,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 60000, // 60 second timeout for image generation
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data?.error || 
          'Failed to generate flower design. Please try again.'
        );
      }
      throw error;
    }
  },

  // Helper to convert image data URL to displayable format
  getImageUrl: (imageUrl?: string, imageData?: string): string | undefined => {
    if (imageData) {
      return imageData.startsWith('data:') ? imageData : `data:image/png;base64,${imageData}`;
    }
    if (imageUrl) {
      // Convert local file path to API endpoint if needed
      return imageUrl.startsWith('http') ? imageUrl : `${API_BASE_URL}${imageUrl}`;
    }
    return undefined;
  },
};
