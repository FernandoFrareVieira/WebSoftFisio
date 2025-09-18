import api from './api';

interface WelcomeMessage {
    message: string;
}

class MessageService {
    async getWelcomeMessage(): Promise<WelcomeMessage> {
        const response = await api.get('/');
        return response.data;
    }
}

export default new MessageService;