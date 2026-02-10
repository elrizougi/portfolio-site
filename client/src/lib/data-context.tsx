import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Project, projects as initialProjects } from '@/data/projects';
import { BlogPost, blogPosts as initialBlogPosts } from '@/data/blog-posts';

export interface Message {
  id: string;
  name: string;
  email: string;
  purpose: string;
  message: string;
  date: string;
  read: boolean;
}

interface DataContextType {
  projects: Project[];
  blogPosts: BlogPost[];
  messages: Message[];
  addProject: (project: Project) => void;
  updateProject: (index: number, project: Project) => void;
  deleteProject: (index: number) => void;
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (id: string, post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  addMessage: (message: Omit<Message, 'id' | 'date' | 'read'>) => void;
  markMessageAsRead: (id: string) => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      name: 'أحمد محمد',
      email: 'ahmed@example.com',
      purpose: 'project',
      message: 'أرغب في الاستفسار عن تكلفة مشروع تحليل بيانات لشركة ناشئة.',
      date: '2025-02-10T10:30:00',
      read: false
    },
    {
      id: '2',
      name: 'Sarah Smith',
      email: 'sarah@company.com',
      purpose: 'consultation',
      message: 'We are looking for consultation regarding our data infrastructure.',
      date: '2025-02-09T14:15:00',
      read: true
    }
  ]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const addProject = (project: Project) => {
    setProjects([...projects, project]);
  };

  const updateProject = (index: number, updatedProject: Project) => {
    const newProjects = [...projects];
    newProjects[index] = updatedProject;
    setProjects(newProjects);
  };

  const deleteProject = (index: number) => {
    const newProjects = [...projects];
    newProjects.splice(index, 1);
    setProjects(newProjects);
  };

  const addBlogPost = (post: BlogPost) => {
    setBlogPosts([post, ...blogPosts]);
  };

  const updateBlogPost = (id: string, updatedPost: BlogPost) => {
    setBlogPosts(blogPosts.map(post => post.id === id ? updatedPost : post));
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts(blogPosts.filter(post => post.id !== id));
  };

  const addMessage = (messageData: Omit<Message, 'id' | 'date' | 'read'>) => {
    const newMessage: Message = {
      ...messageData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      read: false
    };
    setMessages([newMessage, ...messages]);
  };

  const markMessageAsRead = (id: string) => {
    setMessages(messages.map(msg => msg.id === id ? { ...msg, read: true } : msg));
  };

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <DataContext.Provider value={{
      projects,
      blogPosts,
      messages,
      addProject,
      updateProject,
      deleteProject,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      addMessage,
      markMessageAsRead,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
