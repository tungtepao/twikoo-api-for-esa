import { getFromKV ,putDataToKv,listAllKey} from '../utils/esakv';

export interface DemoInfo {
  userid: string;
  name: string;
}

export interface EsaResponce {
    code: number
    msg: string
    data?: any
}

export class DemoService {
  private readonly kvNamespace = 'web';

  async listKey(): Promise<any> {
    return listAllKey(this.kvNamespace);
  }

  async getUser(userid: string): Promise<EsaResponce> {
    console.log('demo service get user:',userid);
    try {
      const result = await getFromKV('totalAccess');
      return {
        code: 200,
        msg:"",
        data:{
        userid: userid,
        name: 'test',
        totalAccess: result
      }};
    } catch (error) {
      console.error('Error in getUser:', error);
      return {
        code: 400,
        msg: 'no data'
      };
    }
  }

  async createUser(user: DemoInfo): Promise<EsaResponce> {
    try {
      // 这里可以添加实际的业务逻辑
      const result = await putDataToKv(user.userid, user);
      console.log("put to kv:", result);
      return {
        code: 200,
        msg: 'save success'
      };
    } catch (e) {
      console.error('Error in createUser:', e);
      return {
        code: 400,
        msg: 'save fail'
      };
    }
  }
}
