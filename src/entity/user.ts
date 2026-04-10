// 用户基本信息接口
export interface UserInfo {
  id: number | null;
  userName: string;
  email: string;
  headImg: string;
}

// 添加用户接口
export interface AddUser {
  userName: string;
  password: string;
  adres: string;
  shopName: string;
  headImg: string;
  email: string;
}