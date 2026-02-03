export interface User {
  userId: string;
  id?: string;           // Added: Supervisor API often uses 'id'
  name: string;
  firstName?: string;    // Added: Supervisor API might split names
  lastName?: string;     // Added: Supervisor API might split names
  email: string;
  phone: string;
  phoneNumber?: string;  // Added: Alternative key name
  dateRegistered: string;
  createdAt?: string;    // Added: Alternative key name
  accountStatus: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  page: number;
  totalUsers?: number;  
  activeUsers?: number;
}


// ✅ Update your component props to use these specific types
export interface UserViewProps {
  data: UsersResponse | undefined;      // General Users
  isLoading: boolean;
  isError: boolean;
  page: number;
  onPageChange: (page: number) => void;
  search: string;
  onSearchChange: (search: string) => void;
}