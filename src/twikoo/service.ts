import { CommentResponse, ConfigReponse, RES_CODE, TwikooComment, TwikooRespone, EVENT_TYPE, EventData } from '../types';
import { getFromKV, putDataToKv } from '../utils/esakv';

import { createHash } from "node:crypto";

// 文章点击量
export const getViewsCount = async (eventData: EventData): Promise<any> => {
  // TODO： 先空着，默认一个
  return {
    "data": {
      "url": eventData.url,
      "title": "Hello World | Hexo",
      "time": 7,
      "created": 1768442065998,
      "updated": 1768523851084,
      "meta": {
          "revision": 6,
          "created": 1768442065998,
          "version": 0,
          "updated": 1768523851084
      },
      "$loki": 1
  },
  "time": 6,
  "updated": 1,
  "accessToken": eventData.accessToken??crypto.randomUUID().replace(/-/g, '')
  }

}

// save comments
export const saveComment = async (eventData: EventData): Promise<TwikooRespone> => {
  if (!eventData.url) {
    throw new Error("URL is required to get comments");
  }
  let key = btoa(eventData.url);// 使用url的base64为kv的存储key

  const commentId = crypto.randomUUID().replace(/-/g, '');
  const mailmd5 = createHash('md5').update(eventData.mail??"").digest('hex');
  const thiscommet: TwikooComment = {
    id: commentId,
    nick: eventData.nick??"",
    mailMd5: mailmd5,
    link: "",
    comment: eventData.comment??"",
    os: "",
    browser: "",
    ipRegion: "",
    master: false,
    like: 0,
    liked: false,
    replies: [],
    ruser: null,
    created: Date.now(),
    updated: Date.now()
  }
  let allcomments: TwikooComment[] = []
  const oldComments = await getFromKV(key);
  console.alert('oldComments:', oldComments)
  if (oldComments === null || oldComments === undefined) {
    allcomments = [thiscommet];
  } else {
    allcomments = [...JSON.parse(oldComments), thiscommet];
  }
  //let allcomments:TwikooComment[] = {...oldComments,thiscommet}
  const result = await putDataToKv(key, allcomments);
  console.log("put to kv:", result);
  //修改一下，为了不刷新
  //return { id: commentId };
  return thiscommet;
}

// get comment
export const getCommet = async (eventData: EventData): Promise<CommentResponse> => {
  if (!eventData.url) {
    throw new Error("URL is required to get comments");
  }
  let key = btoa(eventData.url);
  const result = await getFromKV(key);
  let data: TwikooComment[] = [];
  if (result) {
    try {
      data = JSON.parse(result);
    } catch (e) {
      data = [];
    }
  }
  return {
    data,
    more: false,
    count: data.length,
    accessToken: eventData.accessToken ?? ""
  };
}


export const getConfig = async (eventData: EventData): Promise<ConfigReponse> => {
  const uuid = crypto.randomUUID();
  return {
    code: RES_CODE.SUCCESS,
    accessToken: uuid.replace(/-/g, ''),
    // TODO: 不影响主要功能，先写死，留待有缘
    config: {
      "VERSION": "1.6.44",
      "IS_ADMIN": false,
      "SHOW_IMAGE": "true",
      "LIGHTBOX": "false",
      "SHOW_EMOTION": "true",
      "HIGHLIGHT": "true"
    }
  };
}



