// 事件
export enum EVENT_TYPE {
    COUNTER_GET = "COUNTER_GET", //获取文章点击量
    COMMENT_GET = "COMMENT_GET",   // 读取评论
    GET_CONFIG = "GET_CONFIG",  //获取配置
    COMMENT_SUBMIT = "COMMENT_SUBMIT", //提交评论
}

export enum RES_CODE {
    SUCCESS=0,
    NO_PARAM=100,
    FAIL=1000,
    EVENT_NOT_EXIST=1001,
    PASS_EXIST=1010,
    CONFIG_NOT_EXIST=1020,
    CREDENTIALS_NOT_EXIST=1021,
    CREDENTIALS_INVALID=1025,
    PASS_NOT_EXIST=1022,
    PASS_NOT_MATCH=1023,
    NEED_LOGIN=1024,
    FORBIDDEN=1403,
    AKISMET_ERROR=1030,
    UPLOAD_FAILED=1040
  }

export interface EventData {
    event:EVENT_TYPE
    accessToken?:string|undefined
    url?:string
    href?:string
    title?:string
    nick?:string
    mail?:string
    link?:string
    ua?:string
    comment?:string
}

/*
{"event":"COUNTER_GET",
"accessToken":"0ca89821e7e14705a24fc3fbf314af73",
"url":"/2026/01/15/hello-world/",
"href":"https://demo.iqiu.fans/2026/01/15/hello-world/",
"title":"Hello World | Hexo"}
*/

export interface ResponseData {
    data: any  // TODO
    time:number
    updated:number
}
//下面是返回数据的样例
/*
{
    "data": {
        "url": "/2026/01/15/hello-world/",
        "title": "Hello World | Hexo",
        "time": 2,
        "created": 1768442065998,
        "updated": 1768460233795,
        "meta": {
            "revision": 1,
            "created": 1768442065998,
            "version": 0,
            "updated": 1768460233796
        },
        "$loki": 1
    },
    "time": 1,
    "updated": 1
}
*/


/*
{"event":"GET_CONFIG","accessToken":null}

{
    "code": 0,
    "config": {
        "VERSION": "1.6.44",
        "IS_ADMIN": false,
        "SHOW_IMAGE": "true",
        "LIGHTBOX": "false",
        "SHOW_EMOTION": "true",
        "HIGHLIGHT": "true"
    },
    "accessToken": "e4ff833d64964da99b35abd499304da2"
}
*/

/*
TODO： 历史原因吧，只有一个是bool
*/
export interface ConfigInfo  {
    VERSION:string
    IS_ADMIN:boolean
    SHOW_IMAGE:string
    LIGHTBOX:string
    SHOW_EMOTION:string
    HIGHLIGHT:string
}
export interface ConfigReponse {
    code: RES_CODE
    config:ConfigInfo
    accessToken:string
}

/*
{"event":"COMMENT_GET","accessToken":null,"url":"/2026/01/15/hello-world/"}
{
    "data": [
        {
            "id": "4919a1a471cc414482ee1fac9ec1ea26",
            "nick": "yiqiu",
            "mailMd5": "fb98d44ad7501a959f3f4f4a3f004fe2d9e581ea6207e218c4b02c08a4d75adf",
            "link": "",
            "comment": "<p>我听见风中的声音</p>\n",
            "os": "Windows 11",
            "browser": "Microsoft Edge 143.0.0.0",
            "ipRegion": "",
            "master": false,
            "like": 0,
            "liked": false,
            "replies": [],
            "ruser": null,
            "created": 1768442100218,
            "updated": 1768442100218
        }
    ],
    "more": false,
    "count": 1,
    "accessToken": "b662caafe44841dbb98cc4e36d696fa5"
}
*/
export interface CommentResponse {
    data:TwikooComment[]
    more:boolean
    count:number
    accessToken: string
}

export interface TwikooComment {
    id: string
    nick: string,
    mailMd5: string,
    link: string,
    comment: string,
    os: string,
    browser: string,
    ipRegion: string,
    master: boolean,
    like: number,
    liked: boolean,
    replies: [],
    ruser: string|null,
    created: number,
    updated: number
}

/*
{"event":"COUNTER_GET","accessToken":null,"url":"/2026/01/15/hello-world/","href":"https://demo.iqiu.fans/2026/01/15/hello-world/","title":"Hello World | Hexo"}

{
    "data": {
        "url": "/2026/01/15/hello-world/",
        "title": "Hello World | Hexo",
        "time": 3,
        "created": 1768442065998,
        "updated": 1768478988673,
        "meta": {
            "revision": 2,
            "created": 1768442065998,
            "version": 0,
            "updated": 1768478988673
        },
        "$loki": 1
    },
    "time": 2,
    "updated": 1,
    "accessToken": "c4382dc536aa4e80bb9734706d0bb87e"
}
*/


/*

{"event":"COMMENT_SUBMIT",
"accessToken":"b662caafe44841dbb98cc4e36d696fa5",
"nick":"casablanca",
"mail":"casablanca@test.com",
"link":"",
"ua":"Mozilla/5.0 (Windows NT 11.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
"url":"/2026/01/15/hello-world/",
"href":"https://demo.iqiu.fans/2026/01/15/hello-world/",
"comment":"<p>测试保存评论</p>\n"}

{"id":"81c7d2fca3b846439890d27167b039df"}
*/

// 准备将其他不重要的都用可选参数放这里
export interface TwikooRespone{
    id:string
}