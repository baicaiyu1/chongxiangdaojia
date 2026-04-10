import request from "@/utils/request";
import type { AddUser, UserInfo } from "@/entity/user";


export const getUserInfo = async (id: number) => {
  const params = {
    id
  }
  const res = await request<UserInfo>({
      url: '/user/userInfo',
      method: 'get',
      params
     })
     console.log(res);
  return res
}

export const updateUser = async (data: any) => {
  const res = await request({
      url: '/user/updateUser',
      method: 'post',
      data
     })
     console.log(res);
  return res
}

export const getUserList = async () => {
  const res = await request({
      url: '/user/getUserList',
      method: 'get',
     })
     console.log(res);
  return res
}

export const deleteUser = async (ids: number[]) => {
  const res = await request({
      url: '/user/deleteUser',
      method: 'post',
      data: {
        ids
      }
     })
  return res
}

export const addUser = async (data:AddUser) => {
  const res = await request({
      url: '/user/addUser',
      method: 'post',
      data
     })
     console.log(res);
  return res
}
