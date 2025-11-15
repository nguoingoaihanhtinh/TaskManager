export interface UserQueryParams {
  user_id?: number;
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  [key: string]: any;
}
