import { APP_CONFIG } from "../constants";

async function getFromKV(key:any,kv:string=APP_CONFIG.KV_NAMESPACE ) {
    try {
      const edgeKV = new EdgeKV({ namespace: kv });
      let getType = { type: "text" };
      let value = await edgeKV.get(key, getType);
      console.log("get value from kv=",kv," key=",key,";value=",value)
      if (!value) {
        return null;
      }
      return value;
    } catch (error) {
    //  console.alert(`Error getting key ${key} from KV:`, error);
      throw error;
    }
  }

async function putDataToKv(key: any, data: any, kv:string=APP_CONFIG.KV_NAMESPACE ,options = {}) {
    try {
     console.alert("putDataToKv,kv=",kv,";key=",key,";data=",data)
      const edgeKV = new EdgeKV({ namespace: kv });
      let putRespdata = await edgeKV.put(key, JSON.stringify(data));
      return putRespdata;
   //   console.alert("put data:",putRespdata)
    } catch (error) {
   //   console.alert(`Error putting key ${key} to KV:`, error);
      throw error;
    }
  } 

  // TODDO: 这个是看错了什么文档，猜的，不对
  async function listAllKey(kv:string){
    const edgeKV = new EdgeKV({ namespace: kv });
    return await edgeKV.list();
  }

export {getFromKV,putDataToKv,listAllKey}