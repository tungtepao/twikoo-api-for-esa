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

export interface ResponseData {
    data: any  // TODO
    time:number
    updated:number
}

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

// 准备将其他不重要的都用可选参数放这里
export interface TwikooRespone{
    id:string
}