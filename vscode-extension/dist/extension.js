var zn=Object.create;var yt=Object.defineProperty;var qn=Object.getOwnPropertyDescriptor;var Kn=Object.getOwnPropertyNames;var Jn=Object.getPrototypeOf,Vn=Object.prototype.hasOwnProperty;var Xn=(n,e)=>{for(var t in e)yt(n,t,{get:e[t],enumerable:!0})},Ys=(n,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Kn(e))!Vn.call(n,a)&&a!==t&&yt(n,a,{get:()=>e[a],enumerable:!(s=qn(e,a))||s.enumerable});return n};var $=(n,e,t)=>(t=n!=null?zn(Jn(n)):{},Ys(e||!n||!n.__esModule?yt(t,"default",{value:n,enumerable:!0}):t,n)),Yn=n=>Ys(yt({},"__esModule",{value:!0}),n);var Li={};Xn(Li,{activate:()=>Bi,deactivate:()=>Pi});module.exports=Yn(Li);var Kt=$(require("node:http")),F=$(require("vscode"));var Ge=$(require("node:fs"),1),es=$(require("node:path"),1),va=$(require("node:os"),1);var ee="https://copilot.tencent.com",X="https://www.codebuddy.cn",V="https://www.workbuddy.ai",Qs="/v2/chat/completions",Zs="/v2/plugin/auth/token/refresh",ea="/v2/enterprises/personal/models",ta="/console/enterprises/personal/models",sa="/v2/plugin/auth/models",aa="/v3/config",Yt="/v2/billing/meter/get-user-resource",Qt="/billing/meter/get-user-resource",na="/v2/billing/meter/daily-checkin";var kt="/billing/ide/trial",We="/v2/videos/generations",oa="/activity/growth/buddy/travel/status",ia="/activity/growth/buddy/travel/depart",ra="/activity/growth/buddy/travel/claim",la="/activity/growth/buddy/info",ca="/activity/growth/buddy/first",da="/activity/growth/buddy/agreement",ua="/activity/growth/streak",pa="/activity/growth/redeem",ma="/activity/growth/lottery/chances",ha="/activity/growth/lottery/draw",ke="/v2/report",fa="/activity/growth/heatmap",ga="/activity/growth/makeup-cards/use",ba="/billing/meter/claim-gift",ya="/billing/meter/claim-compensation";var te="1.3.22",ot="XCool-603/dsh-workbuddy2api";var P={NONE:"none",HARD_CREDIT:"hard_credit",SOFT_RATE:"soft_rate",SESSION_DEAD:"session_dead",NOT_FOUND:"not_found",MODEL_BLOCKED:"model_blocked",IMAGE_INVALID:"image_invalid",SERVER:"server",CONTENT_BLOCKED:"content_blocked",BAD_PARAMS:"bad_params",ACCOUNT_FAULT:"account_fault",PROMPT_TOO_LONG:"prompt_too_long",WAF_BLOCK:"waf_block",CLIENT:"client"};function Zt(n,e=[]){let t=String(n||"").replace(/credits?/gi,"").trim(),s=t.match(/x?\s*([0-9]+(?:\.[0-9]+)?)/i),a=s?Number(s[1]):null,o=Array.isArray(e)?e:[],i="";for(let r of o)if(typeof r=="string"&&r.startsWith("badge:")){let d=r.split(":");if(d[1]){i=d[1];break}}let l=a===0||i.includes("\u514D\u8D39")||/free\s*now/i.test(i),c=a!==null?`x${a.toFixed(2)}`:t||"-";return{credits:t||"",rate:c,multiplier:a,isFree:l,badge:i}}var ka={hy4free:{efforts:["high"],defaultEffort:"high"},hy4std:{efforts:["high"],defaultEffort:"high"},"hy4-preview-x":{efforts:["high"],defaultEffort:"high"},hy3:{efforts:["high"],defaultEffort:"high"},"hy3-x":{efforts:["low","high"],defaultEffort:"high"},"glm-5.3":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.3-flash":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.3-flashx":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.2":{efforts:["medium","high"],defaultEffort:"medium"},"glm-5.0":{efforts:["medium"],defaultEffort:"medium"},"glm-5.0-turbo":{efforts:["medium"],defaultEffort:"medium"},"glm-4.7":{efforts:["medium"],defaultEffort:"medium"},"glm-4.6v":{efforts:["medium"],defaultEffort:"medium"},"minimax-m2.7":{efforts:["medium"],defaultEffort:"medium"},"minimax-m2.5":{efforts:["medium"],defaultEffort:"medium"},"minimax-m3-pay":{efforts:["medium"],defaultEffort:"medium"},"minimax-m3.1-flash":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"kimi-k3-2":{efforts:["medium"],defaultEffort:"medium"},"kimi-k3-1":{efforts:["medium"],defaultEffort:"medium"},"kimi-k3.1-pro":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k2.8-preview":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k2.5":{efforts:["medium"],defaultEffort:"medium"},"kimi-k2-thinking":{efforts:["medium"],defaultEffort:"medium"},"deepseek-v4-flash":{efforts:["high"],defaultEffort:"high"},"deepseek-v4.1-flash":{efforts:["low","high","max"],defaultEffort:"high"},"deepseek-v4-pro":{efforts:["high"],defaultEffort:"high"},"deepseek-v3-2-volc":{efforts:["medium"],defaultEffort:"medium"},"hunyuan-2.0-thinking":{efforts:["medium"],defaultEffort:"medium"},"space-bunny":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"step-5-preview":{efforts:["low","medium","high"],defaultEffort:"high"},"mimo-v2.6-pro":{efforts:["high"],defaultEffort:"high"}},wa={"max-model":{efforts:["high"],defaultEffort:"high"},hy4free:{efforts:["high"],defaultEffort:"high"},hy4std:{efforts:["high"],defaultEffort:"high"},hy3:{efforts:["low","high"],defaultEffort:"high"},"deepseek-v4.1-flash-sg":{efforts:["low","high","max"],defaultEffort:"high"},"deepseek-v4.1-flash":{efforts:["high"],defaultEffort:"high"},"gpt-6-astra":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"gpt-6.1-sol":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gpt-6-sol":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gpt-6-luna":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gpt-5.6-sol":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"gpt-5.6-terra":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"gpt-5.6-luna":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"grok-4.7":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gemini-3.8-flash":{efforts:["low","medium","high"],defaultEffort:"high"},"glm-5.3":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.3-flash":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k3.1-pro":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k3.1-pro-highspeed":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k3":{efforts:["medium"],defaultEffort:"medium"},"minimax-m3.1-flash":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"}};function O(n){let e=Zt(n.credits,n.tags);return{id:n.id,bareId:n.id.replace(/^(cn|global):/i,""),name:n.name,description:n.description||"",realm:n.realm,contextWindow:n.contextWindow||2e5,maxTokens:n.maxTokens||32e3,supportsImages:!!n.supportsImages,supportsReasoning:!!n.supportsReasoning,supportsToolCall:!!(n.supportsToolCall??!0),supportedEfforts:n.supportedEfforts||[],defaultEffort:n.defaultEffort||"",credits:e.credits,rate:n.rate||e.rate,multiplier:n.multiplier??e.multiplier,isFree:n.isFree??e.isFree,badge:n.badge||e.badge||"",tags:n.tags||[],vendor:n.vendor||""}}var xa=[O({id:"auto-free",name:"Auto Free (\u667A\u80FD\u514D\u8D39\u6A21\u578B\u8DEF\u7531)",description:"\u4F18\u5148\u8DEF\u7531\u5F53\u524D\u53EF\u7528 x0.00 \u514D\u8D39\u65D7\u8230\u4E0E\u8D85\u4F4E\u500D\u7387\u6A21\u578B",realm:"auto",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.00",isFree:!0,badge:"\u667A\u80FD\u514D\u8D39"}),O({id:"global:hy4flash-free",name:"Hy4 Flash Free (Global)",description:"\u6700\u65B0\u6DF7\u5143\u65D7\u8230\u6781\u901F\u514D\u8D39\u7248",realm:"global",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:quick-answer",name:"Quick Answer (Global)",description:"\u6781\u901F\u514D\u8D39\u95EE\u7B54\u6A21\u578B",realm:"global",contextWindow:2e5,maxTokens:32e3,credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:hy4free",name:"Hy4 Free (Global)",description:"\u6700\u65B0\u65D7\u8230\u6A21\u578B\uFF0CAgent\u4E0E\u591A\u6A21\u4E13\u957F",realm:"global",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:hy3",name:"Hy3 (Global)",description:"\u6DF7\u5143\u601D\u8003\u6A21\u578B\uFF0C\u589E\u5F3A\u63A8\u7406\u80FD\u529B",realm:"global",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","high"],credits:"x0.00",badge:"Free now"}),O({id:"global:gpt-6-luna",name:"GPT-6-Luna (Global)",description:"\u9AD8\u541E\u5410\u9AD8\u6027\u4EF7\u6BD4\u8F7B\u91CF\u4EFB\u52A1\u6A21\u578B",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x0.07"}),O({id:"global:glm-5.3-flash",name:"GLM-5.3-Flash (Global)",description:"\u539F\u751F\u591A\u6A21\u6001\u89C6\u89C9\u4E0E\u6781\u901F\u7F16\u7A0B\u6A21\u578B",realm:"global",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.08"}),O({id:"global:minimax-m3.1-flash",name:"MiniMax-M3.1-Flash (Global)",description:"\u539F\u751F\u591A\u6A21\u6001 Agent \u4E0E\u6781\u901F\u63A8\u7406",realm:"global",contextWindow:2e5,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.08"}),O({id:"global:deepseek-v4.1-flash",name:"DeepSeek-V4.1-Flash (Global)",description:"DeepSeek \u65D7\u8230\u6A21\u578B\uFF0C1M \u4E0A\u4E0B\u6587\u7A97\u53E3\uFF0C\u539F\u751F\u591A\u6A21\u6001\uFF0C\u56FD\u9645\u7248\u514D\u8D39",realm:"global",contextWindow:1e6,maxTokens:128e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:deepseek-v4.1-flash-sg",name:"DeepSeek-V4.1-Flash SG (Global)",description:"DeepSeek \u65D7\u8230\u6A21\u578B\uFF08\u65B0\u52A0\u5761\u8282\u70B9\uFF0Cx0.11 \u6536\u8D39\uFF09",realm:"global",contextWindow:1e6,maxTokens:128e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.11"}),O({id:"global:gpt-5.6-luna",name:"GPT-5.6-Luna (Global)",description:"OpenAI \u8F7B\u91CF\u6A21\u578B\uFF0C\u54CD\u5E94\u5FEB\u901F",realm:"global",contextWindow:272e3,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.14"}),O({id:"global:default-model",name:"Auto (Global)",description:"\u5FEB\u901F\u54CD\u5E94\uFF0C\u9002\u5408\u65E5\u5E38\u95EE\u7B54\u548C\u7B80\u5355\u4EFB\u52A1",realm:"global",contextWindow:176e3,maxTokens:24e3,supportsImages:!0,credits:"x0.15"}),O({id:"global:hy4std",name:"Hy4 Standard (Global)",description:"\u6DF7\u5143\u65D7\u8230\u6807\u51C6\u7248",realm:"global",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.29"}),O({id:"global:glm-5.3",name:"GLM-5.3 (Global)",description:"\u80FD\u529B\u5747\u8861\uFF0C\u9002\u5408\u957F\u7A0B\u5DE5\u7A0B\u4EFB\u52A1",realm:"global",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.69"}),O({id:"global:gemini-3.8-flash",name:"Gemini-3.8-Flash (Global)",description:"\u80FD\u529B\u5747\u8861\uFF0C\u591A\u6A21\u6001\u9AD8\u6548\u63A8\u7406",realm:"global",contextWindow:1e6,maxTokens:65536,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high"],credits:"x0.95"}),O({id:"global:kimi-k3.1-pro",name:"Kimi-K3.1-Pro (Global)",description:"3\u4E07\u4EBF\u7EA7\u53C2\u6570\u5168\u80FD\u6A21\u578B",realm:"global",contextWindow:256e3,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.97"}),O({id:"global:gpt-6.1-sol",name:"GPT-6.1-Sol (Global)",description:"\u4E13\u4E3A\u590D\u6742\u7F16\u7801\u4E0E\u667A\u80FD\u4F53\u5DE5\u4F5C\u6D41\u6784\u5EFA",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x1.33",badge:"\u7F16\u7801\u4E3B\u529B"}),O({id:"global:gpt-6-sol",name:"GPT-6-Sol (Global)",description:"\u590D\u6742\u7F16\u7801\u4E0E\u957F\u7A0B Agent \u65D7\u8230",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x1.33"}),O({id:"global:max-model",name:"Max (Global)",description:"\u66F4\u5F3A\u7684\u6DF1\u5EA6\u63A8\u7406\u80FD\u529B",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,credits:"x1.33"}),O({id:"global:gpt-5.6-terra",name:"GPT-5.6-Terra (Global)",description:"OpenAI \u5747\u8861\u4E3B\u529B\u6A21\u578B",realm:"global",contextWindow:272e3,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x1.39"}),O({id:"global:kimi-k3.1-pro-highspeed",name:"Kimi-K3.1-Pro-Highspeed (Global)",description:"2-3x \u6781\u901F\u8F93\u51FA\u65D7\u8230",realm:"global",contextWindow:256e3,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x1.56"}),O({id:"global:kimi-k3",name:"Kimi-K3 (Global)",description:"\u590D\u6742\u957F\u7A0B\u4E0E\u524D\u7AEF\u5F00\u53D1\u4E13\u957F",realm:"global",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,credits:"x1.62"}),O({id:"global:grok-4.7",name:"Grok-4.7 (Global)",description:"SpaceXAI \u524D\u6CBF\u7F16\u7A0B\u4E0E\u79D1\u7814\u5DE5\u4F5C\u6A21\u578B",realm:"global",contextWindow:256e3,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x1.90"}),O({id:"global:gpt-5.6-sol",name:"GPT-5.6-Sol (Global)",description:"OpenAI \u6DF1\u5EA6\u957F\u7A0B\u63A8\u7406",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x3.47"}),O({id:"global:gpt-6-astra",name:"GPT-6-Astra (Global)",description:"OpenAI \u9876\u7EA7\u590D\u6742\u63A8\u7406\u65D7\u8230",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x6.67",badge:"\u6700\u9AD8\u500D\u7387"}),O({id:"cn:hy4flash-free",name:"Hy4 Flash \u9650\u65F6\u514D\u8D39 (CN)",description:"\u6DF7\u5143\u65D7\u8230\u6781\u901F\u9650\u65F6\u514D\u8D39\u7248",realm:"cn",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u9650\u65F6\u514D\u8D39"}),O({id:"cn:hy4free",name:"Hy4 \u9650\u65F6\u514D\u8D39 (CN)",description:"\u6700\u65B0\u65D7\u8230\u6A21\u578B\uFF0CAgent\u4E0E\u591A\u6A21\u4E13\u957F",realm:"cn",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u9650\u65F6\u514D\u8D39"}),O({id:"cn:hy3",name:"Hy3 \u9650\u65F6\u514D\u8D39 (CN)",description:"\u6DF7\u5143\u601D\u8003\u6A21\u578B\uFF0C\u589E\u5F3A\u63A8\u7406\u80FD\u529B",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,credits:"x0.00",badge:"\u9650\u65F6\u514D\u8D39"}),O({id:"cn:hunyuan-2.0-thinking",name:"Hunyuan-2.0-Thinking (CN)",description:"\u6DF7\u5143 2.0 \u601D\u8003\u8F7B\u91CF\u6A21\u578B",realm:"cn",contextWindow:128e3,maxTokens:16e3,supportsReasoning:!0,credits:"x0.04"}),O({id:"cn:hy3-x",name:"Hy3-X (CN)",description:"\u6DF7\u5143\u601D\u8003\u589E\u5F3A\u7248",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","high"],credits:"x0.05"}),O({id:"cn:glm-5.3-flash",name:"GLM-5.3-Flash (CN)",description:"\u539F\u751F\u591A\u6A21\u6001\u89C6\u89C9\u6A21\u578B",realm:"cn",contextWindow:1e6,maxTokens:131072,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.08"}),O({id:"cn:glm-5.3-flashx",name:"GLM-5.3-FlashX (CN)",description:"\u6781\u901F\u589E\u5F3A\u63A8\u7406\u591A\u6A21\u6001\u6A21\u578B",realm:"cn",contextWindow:1e6,maxTokens:131072,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.14"}),O({id:"cn:minimax-m3.1-flash",name:"MiniMax-M3.1-Flash (CN)",description:"\u6781\u901F\u7F16\u7A0B\u4E0E\u529E\u516C\u591A\u6A21\u6001",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.08"}),O({id:"cn:space-bunny",name:"Space-Bunny (CN)",description:"\u6781\u5FEB\u7F16\u7801\u533F\u540D\u5927\u6A21\u578B\uFF0C\u652F\u6301\u591A\u6A21\u6001",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.08"}),O({id:"cn:deepseek-v4.1-flash",name:"DeepSeek-V4.1-Flash (CN)",description:"V4.1-Flash \u6700\u65B0\u7248\uFF0C1M \u4E0A\u4E0B\u6587\uFF0C\u539F\u751F\u591A\u6A21\u6001",realm:"cn",contextWindow:1e6,maxTokens:128e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.11"}),O({id:"cn:glm-4.6v",name:"GLM-4.6V (CN)",description:"\u89C6\u89C9\u591A\u6A21\u6001\u6A21\u578B",realm:"cn",contextWindow:128e3,maxTokens:16e3,supportsImages:!0,credits:"x0.11"}),O({id:"cn:mimo-v2.6-pro",name:"MiMo-V2.6-Pro (CN)",description:"Xiaomi \u65D7\u8230\u63A8\u7406\u6A21\u578B",realm:"cn",contextWindow:256e3,maxTokens:32e3,supportsReasoning:!0,credits:"x0.13"}),O({id:"cn:fast-model",name:"\u5FEB\u901F Fast (CN)",description:"\u4F18\u5148\u54CD\u5E94\u901F\u5EA6\uFF0C\u9002\u5408\u7B80\u5355\u95EE\u7B54",realm:"cn",contextWindow:2e5,maxTokens:32e3,credits:"x0.15"}),O({id:"cn:deepseek-v4-flash",name:"DeepSeek-V4-Flash (CN)",description:"1M \u4E0A\u4E0B\u6587\u65D7\u8230\u5FEB\u901F\u7248",realm:"cn",contextWindow:1e6,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.17"}),O({id:"cn:minimax-m2.5",name:"MiniMax-M2.5 (CN)",description:"\u7ECF\u5178\u5747\u8861\u5BF9\u8BDD\u6A21\u578B",realm:"cn",contextWindow:2e5,maxTokens:32e3,credits:"x0.18"}),O({id:"cn:glm-4.7",name:"GLM-4.7 (CN)",description:"\u667A\u8C31\u8F7B\u91CF\u4EE3\u7801\u6A21\u578B",realm:"cn",contextWindow:128e3,maxTokens:16e3,credits:"x0.23"}),O({id:"cn:hy4std",name:"Hy4 Standard (CN)",description:"\u6DF7\u5143\u65D7\u8230\u6807\u51C6\u7248",realm:"cn",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.29"}),O({id:"cn:step-5-preview",name:"Step-5-Preview (CN)",description:"\u9636\u8DC3 StepFun \u65D7\u8230\u57FA\u6A21",realm:"cn",contextWindow:256e3,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","medium","high"],credits:"x0.33"}),O({id:"cn:kimi-k2.5",name:"Kimi-K2.5 (CN)",description:"\u957F\u6587\u672C\u901A\u7528\u6A21\u578B",realm:"cn",contextWindow:2e5,maxTokens:32e3,credits:"x0.45"}),O({id:"cn:balanced-model",name:"\u5747\u8861 Balanced (CN)",description:"\u517C\u987E\u901F\u5EA6\u4E0E\u8D28\u91CF",realm:"cn",contextWindow:256e3,maxTokens:32e3,credits:"x0.50"}),O({id:"cn:deepseek-v4-pro",name:"DeepSeek-V4-Pro (CN)",description:"DeepSeek \u6DF1\u5EA6\u79D1\u7814/\u4EE3\u7801\u65D7\u8230",realm:"cn",contextWindow:1e6,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.51"}),O({id:"cn:glm-5.3",name:"GLM-5.3 (CN)",description:"\u590D\u6742\u8F6F\u4EF6\u5DE5\u7A0B\u4E0E\u957F\u7A0B Agent \u65D7\u8230",realm:"cn",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.69"}),O({id:"cn:glm-5.2",name:"GLM-5.2 (CN)",description:"1M \u4E0A\u4E0B\u6587\uFF0C\u591C\u95F4\u6298\u6263\u6A21\u578B",realm:"cn",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.79",badge:"\u591C\u95F4\u6298\u6263"}),O({id:"cn:kimi-k3.1-pro",name:"Kimi-K3.1-Pro (CN)",description:"Kimi 3\u4E07\u4EBF\u53C2\u6570\u5168\u80FD\u5347\u7EA7\u7248",realm:"cn",contextWindow:256e3,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.97"}),O({id:"cn:kimi-k3-1",name:"Kimi-K3-1 (CN)",description:"\u590D\u6742\u957F\u7A0B\u4E0E\u524D\u7AEF\u5F00\u53D1\u4E13\u957F",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,credits:"x1.62"}),O({id:"hunyuan-image-v3.0",name:"Hunyuan Image 3.0 \u6DF7\u5143\u6587\u751F\u56FE",description:"\u6DF7\u5143\u6587\u751F\u56FE\u9AD8\u6E05\u5927\u6A21\u578B (/v1/images/generations)",realm:"cn",contextWindow:8192,maxTokens:2048,supportsImages:!1,rate:"\u751F\u56FE",badge:"\u6587\u751F\u56FE",tags:["text-to-image"]}),O({id:"hunyuan-image-v2.0-general-edit",name:"Hunyuan Image 2.0 \u6DF7\u5143\u56FE\u751F\u56FE/\u4FEE\u56FE",description:"\u6DF7\u5143\u56FE\u7247\u7F16\u8F91\u4E0E\u91CD\u7ED8\u5927\u6A21\u578B (/v1/images/edits)",realm:"cn",contextWindow:8192,maxTokens:2048,supportsImages:!0,rate:"\u4FEE\u56FE",badge:"\u56FE\u751F\u56FE",tags:["image-to-image"]}),O({id:"kling-video-v3",name:"Kling 3.0 \u53EF\u7075\u89C6\u9891\u76F4\u51FA",description:"\u6587\u751F\u89C6\u9891 / \u56FE\u751F\u89C6\u9891\u5927\u6A21\u578B",realm:"video",contextWindow:8192,maxTokens:2048,supportsImages:!0,rate:"\u89C6\u9891",badge:"\u53EF\u70753.0"}),O({id:"minimax-video-h3",name:"MiniMax-H3 \u6D77\u87BA\u89C6\u9891\u76F4\u51FA",description:"\u6D77\u87BA\u9AD8\u6E05\u89C6\u9891\u751F\u6210\u6A21\u578B",realm:"video",contextWindow:8192,maxTokens:2048,supportsImages:!0,rate:"\u89C6\u9891",badge:"\u6D77\u87BAH3"})],we={"deepseek-chat":"cn:deepseek-v4.1-flash","deepseek-reasoner":"cn:deepseek-v4-pro","gpt-4o":"global:gpt-6.1-sol","gpt-4o-mini":"global:gpt-6-luna","claude-3-5-sonnet":"global:gpt-6.1-sol","claude-3-7-sonnet":"global:gpt-6-astra","gemini-flash":"global:gemini-3.8-flash","kling-v3-std":"kling-video-v3","kling-v3-pro":"kling-video-v3",keling:"kling-video-v3",hailuo:"minimax-video-h3"};var _e={checkinHours:[9,21],travelHours:[9,21],tasksHours:[11],schoolHours:[12],catHours:[1],keepaliveHours:[22],activityReportCount:5,checkinEnabled:!0,travelEnabled:!0,tasksEnabled:!0,schoolEnabled:!0,catEnabled:!0,keepaliveEnabled:!0},_a={enabled:!1,allowedIPs:[],allowLocalhost:!0},xt={enabled:!1,webhooks:[],events:["ban","401","cooling","low_credit"],minCredit:50},vt={authDir:"",gatewayPort:7863,apiKey:"",webPassword:"",allowRegister:!1,portalAsHome:!1,maxInFlightCN:3,maxInFlightGlobal:2,queueTimeoutMs:6e4,streamIdleTimeoutMs:9e4,deviceTokenPath:"",autoCheckin:!0,autoTravel:!0,autoTasks:!0,autoRefreshToken:!0,autoFreeEnabled:!0,expiringSoonHours:168,idleWeightPerHour:.5,idleWeightMax:5,costExploreIntervalMs:1800*1e3,promptMode:"none",promptText:"",proxy:"",enabledModels:[],aliases:{...we},modelRoutes:{},freeModels:["global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:quick-answer","global:hy4free","cn:hy4free"],observedPaidModels:[],schedule:{..._e},ipWhitelist:{..._a},alerts:{...xt}};function je(n,e){if(!Array.isArray(n)||n.length===0)return[...e];let t=n.map(s=>Number(s)).filter(s=>Number.isInteger(s)&&s>=0&&s<=23);return t.length>0?[...new Set(t)].sort((s,a)=>s-a):[...e]}function wt(n){let e=n&&typeof n=="object"?n:{},t=e.schedule&&typeof e.schedule=="object"?e.schedule:{},s=e.ipWhitelist&&typeof e.ipWhitelist=="object"?e.ipWhitelist:{},a=e.alerts&&typeof e.alerts=="object"?e.alerts:{};return{...vt,...e,aliases:{...we,...e.aliases&&typeof e.aliases=="object"?e.aliases:{}},modelRoutes:e.modelRoutes&&typeof e.modelRoutes=="object"?{...e.modelRoutes}:{},enabledModels:Array.isArray(e.enabledModels)?[...e.enabledModels]:[],freeModels:Array.isArray(e.freeModels)&&e.freeModels.length>0?[...e.freeModels]:[...vt.freeModels],observedPaidModels:Array.isArray(e.observedPaidModels)?[...new Set(e.observedPaidModels.map(o=>String(o||"").trim().toLowerCase()).filter(Boolean))]:[],schedule:{..._e,...t,checkinHours:je(t.checkinHours,_e.checkinHours),travelHours:je(t.travelHours,_e.travelHours),tasksHours:je(t.tasksHours,_e.tasksHours),schoolHours:je(t.schoolHours,_e.schoolHours),catHours:je(t.catHours,_e.catHours),keepaliveHours:je(t.keepaliveHours,_e.keepaliveHours),activityReportCount:Math.max(1,Number(t.activityReportCount??_e.activityReportCount)||5)},ipWhitelist:{..._a,...s,allowedIPs:Array.isArray(s.allowedIPs)?[...s.allowedIPs]:[],allowLocalhost:s.allowLocalhost!==void 0?!!s.allowLocalhost:!0},alerts:{...xt,...a,webhooks:Array.isArray(a.webhooks)?a.webhooks.filter(Boolean):[],events:Array.isArray(a.events)&&a.events.length>0?[...a.events]:[...xt.events],minCredit:Math.max(0,Number(a.minCredit??xt.minCredit)||0)}}}var _t=class{constructor(e={},t={}){let s=typeof t=="string"?t:t?.dshHome;this.dshHome=s||process.env.DSH_HOME||es.default.join(va.default.homedir(),".dsh"),this.configPath=es.default.join(this.dshHome,".workbuddy2api-config.json");let a=e&&typeof e=="object"?e:{};this.data=wt(a),this.load(a)}load(e={}){try{if(Ge.default.existsSync(this.configPath)){let t=JSON.parse(Ge.default.readFileSync(this.configPath,"utf8")),s=["global:hy4free,cn:hy4free,global:deepseek-v4.1-flash-sg,global:hy3,cn:hy3","global:hy4free,cn:hy4free,global:deepseek-v4.1-flash,global:deepseek-v4.1-flash-sg,global:hy3,cn:hy3"],a=!1;if(Array.isArray(t.freeModels)){let o=t.freeModels.map(i=>String(i||"").trim().toLowerCase()).join(",");s.includes(o)&&(t.freeModels=[...vt.freeModels],a=!0)}this.data=wt({...e,...t}),a&&this.save()}}catch(t){console.warn("[config-store] \u8BFB\u53D6\u6301\u4E45\u5316\u914D\u7F6E\u5F02\u5E38:",t.message)}return this.data}get(e){return this.data[e]}getAll(){return wt(this.data)}update(e={}){let t={...this.data};for(let[s,a]of Object.entries(e))a!==void 0&&(s==="aliases"&&a&&typeof a=="object"?t.aliases={...a}:s==="modelRoutes"&&a&&typeof a=="object"?t.modelRoutes={...a}:s==="schedule"&&a&&typeof a=="object"?t.schedule={...t.schedule,...a}:s==="ipWhitelist"&&a&&typeof a=="object"?t.ipWhitelist={...t.ipWhitelist,...a}:s==="alerts"&&a&&typeof a=="object"?t.alerts={...t.alerts,...a}:s==="enabledModels"&&Array.isArray(a)?t.enabledModels=[...a]:s==="freeModels"&&Array.isArray(a)?t.freeModels=[...a]:s==="observedPaidModels"&&Array.isArray(a)?t.observedPaidModels=[...a]:s in vt&&(t[s]=a));return this.data=wt(t),this.save(),this.getAll()}save(){try{Ge.default.existsSync(this.dshHome)||Ge.default.mkdirSync(this.dshHome,{recursive:!0}),Ge.default.writeFileSync(this.configPath,JSON.stringify(this.data,null,2),{mode:384})}catch(e){console.warn("[config-store] \u4FDD\u5B58\u914D\u7F6E\u5931\u8D25:",e.message)}}};var ne=$(require("node:fs"),1),he=$(require("node:path"),1),ss=$(require("node:os"),1);function Ie(n){if(!n||typeof n!="string")return null;let e=n.split(".");if(e.length<2)return null;try{let t=e[1].replace(/-/g,"+").replace(/_/g,"/"),s=t.length%4===0?"":"=".repeat(4-t.length%4),a=Buffer.from(t+s,"base64").toString("utf8");return JSON.parse(a)}catch{return null}}var Tt=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||he.default.join(ss.default.homedir(),".dsh"),this.storePath=he.default.join(this.dshHome,".workbuddy2api-accounts.json"),this.authDir=e.authDir||"",this.skipDiscovery=!!e.skipDiscovery,this.accounts=new Map,this.activeUid=null,this._authWatchTimer=null,this._lastAuthFingerprint="",this._fileSignatures=new Map,this.init()}init(){try{if(ne.default.existsSync(this.storePath)){let e=JSON.parse(ne.default.readFileSync(this.storePath,"utf8"));if(Array.isArray(e.accounts))for(let t of e.accounts)t.account?.uid&&(t.disabled=!!t.disabled,t.disabledReason=t.disabledReason||"",t.manualDisabled=!!t.manualDisabled,t.manualDisabledReason=t.manualDisabledReason||"",t.disabled&&!t.manualDisabled&&t.disabledReason.startsWith("\u8D26\u53F7\u5F02\u5E38(11140)")&&!/request illegal|account blocked/i.test(t.disabledReason)&&(t.disabled=!1,t.disabledReason=""),this.accounts.set(t.account.uid,t));e.activeUid&&(this.activeUid=e.activeUid)}}catch(e){console.warn("[account-store] \u8BFB\u53D6\u4E3B\u5B58\u50A8\u5F02\u5E38:",e.message)}if(!this.skipDiscovery){let e=[this.authDir,he.default.join(this.dshHome,"workbuddy2api-auths"),"c:\\Work\\workbody\\workbuddy2api\\auths",he.default.join(process.cwd(),"auths")].filter(Boolean);for(let t of[...new Set(e)])this.importFromAuthDir(t);this.importFromCodeBuddyCli()}if((!this.activeUid||!this.accounts.has(this.activeUid))&&this.accounts.size>0){let e=this.getAll().find(t=>!this.isAccountUnavailable(t));this.activeUid=e?.account?.uid||this.accounts.keys().next().value}this.save()}importFromAuthDir(e,t={}){if(!e||!ne.default.existsSync(e))return{added:0,updated:0};let s=0,a=0,o=!!t.updateExisting;try{let i=ne.default.readdirSync(e).filter(l=>l.endsWith(".json"));for(let l of i)try{let c=he.default.join(e,l),r=ne.default.statSync(c),d=`${r.mtimeMs}|${r.size}`;if(o&&this._fileSignatures.get(c)===d)continue;let u=JSON.parse(ne.default.readFileSync(c,"utf8")),p=u.account?.uid||u.uid;if(!p)continue;let h=u.auth?.realm||u.realm||(l.includes("cn")?"cn":"global"),w=u.auth?.accessToken||u.accessToken||"",y=u.auth?.refreshToken||u.refreshToken||"",v=u.auth?.expiresAt||u.expiresAt||0,C=u.auth?.domain||u.domain||"";if(this.accounts.has(p)){if(o){let A=this.accounts.get(p),L=!!(w&&w!==A.auth?.accessToken),I=!!(y&&y!==A.auth?.refreshToken);(L||I)&&(A.auth={...A.auth||{},realm:h||A.auth?.realm||"cn",accessToken:w||A.auth?.accessToken||"",refreshToken:y||A.auth?.refreshToken||"",expiresAt:v||A.auth?.expiresAt||0,domain:C||A.auth?.domain||""},L&&(A.disabled=!1,A.disabledReason="",A.sessionDeadStreak=0),A.updatedAt=Date.now(),a++)}}else{let A={account:{uid:p,nickname:u.account?.nickname||u.nickname||`Account-${p.slice(0,8)}`,enterpriseId:u.account?.enterpriseId||u.enterpriseId||"",provider:u.account?.provider||u.provider||""},auth:{realm:h,accessToken:w,refreshToken:y,expiresAt:v,domain:C},disabled:!!u.disabled,disabledReason:u.disabledReason||"",manualDisabled:!!u.manualDisabled,manualDisabledReason:u.manualDisabledReason||"",source:"workbuddy2api-auths",updatedAt:Date.now()};this.accounts.set(p,A),s++}this._fileSignatures.set(c,d)}catch{}}catch(i){console.warn("[account-store] \u5BFC\u5165 auths \u76EE\u5F55\u5F02\u5E38:",i.message)}return{added:s,updated:a}}importFromCodeBuddyCli(){let e=process.env.LOCALAPPDATA||he.default.join(ss.default.homedir(),"AppData","Local"),t=he.default.join(e,"CodeBuddyExtension","Data","Public","auth");if(ne.default.existsSync(t))try{let s=ne.default.readdirSync(t).filter(a=>a.endsWith(".info"));for(let a of s)try{let o=ne.default.readFileSync(he.default.join(t,a),"utf8"),i=JSON.parse(o),l=i.uid||i.account?.uid,c=i.token||i.accessToken||i.access_token;l&&c&&!this.accounts.has(l)&&this.accounts.set(l,{account:{uid:l,nickname:i.nickname||i.userName||"CodeBuddy-CLI",enterpriseId:i.enterpriseId||""},auth:{realm:i.realm||"cn",accessToken:c,refreshToken:i.refreshToken||i.refresh_token||"",expiresAt:Date.now()+36e5*2,domain:i.domain||""},disabled:!1,disabledReason:"",source:"codebuddy-cli",updatedAt:Date.now()})}catch{}}catch{}}save(){try{ne.default.existsSync(this.dshHome)||ne.default.mkdirSync(this.dshHome,{recursive:!0});let e={activeUid:this.activeUid,accounts:Array.from(this.accounts.values())};ne.default.writeFileSync(this.storePath,JSON.stringify(e,null,2),{mode:384})}catch(e){console.warn("[account-store] \u4FDD\u5B58\u8D26\u53F7\u5B58\u50A8\u5931\u8D25:",e.message)}}getAll(){return Array.from(this.accounts.values())}get(e){return this.accounts.get(e)}getActive(){return this.activeUid&&this.accounts.has(this.activeUid)?this.accounts.get(this.activeUid):this.accounts.values().next().value||null}setActive(e){return this.accounts.has(e)?(this.activeUid=e,this.save(),!0):!1}isAccountUnavailable(e){return!!(e?.disabled||e?.manualDisabled)}setDisabled(e,t,s=""){let a=this.accounts.get(e);return a?(a.disabled=!!t,a.disabledReason=t?s||"\u7CFB\u7EDF\u505C\u7528":"",a.manualDisabled=!!t,a.manualDisabledReason=t?s||"\u624B\u52A8\u505C\u7528":"",a.updatedAt=Date.now(),this.save(),!0):!1}setAutoDisabled(e,t,s=""){let a=this.accounts.get(e);return a?(a.disabled=!!t,a.disabledReason=t?s||"\u81EA\u52A8\u7194\u65AD\u7981\u7528":"",a.updatedAt=Date.now(),this.save(),!0):!1}setManualDisabled(e,t,s="manual"){let a=this.accounts.get(e);if(!a)return!1;let o=!!a.manualDisabled;return a.manualDisabled=!!t,a.manualDisabledReason=t?s||"manual":"",a.updatedAt=Date.now(),this.save(),{found:!0,changed:o!==a.manualDisabled,acc:a}}reviveAccount(e){let t=this.accounts.get(e);if(!t)return!1;let s=!!(t.disabled||t.disabledReason);return t.disabled=!1,t.disabledReason="",t.sessionDeadStreak=0,t.updatedAt=Date.now(),this.save(),{found:!0,changed:s,acc:t}}updateAccountToken(e,t,s="",a=7200){let o=this.accounts.get(e);return o?(t&&(o.auth.accessToken=String(t).trim()),s&&(o.auth.refreshToken=String(s).trim()),o.auth.expiresAt=Date.now()+Math.max(300,Number(a||7200))*1e3,o.disabled=!1,o.disabledReason="",o.manualDisabled=!1,o.manualDisabledReason="",o.sessionDeadStreak=0,o.updatedAt=Date.now(),this.save(),o):null}upsert(e){let t=e.account?.uid;if(!t)throw new Error("Account must have a valid uid");let s=this.accounts.get(t),a={...s,...e,account:{...s?.account||{},...e.account},auth:{...s?.auth||{},...e.auth},disabled:e.disabled!==void 0?!!e.disabled:!!s?.disabled,disabledReason:e.disabledReason??s?.disabledReason??"",manualDisabled:e.manualDisabled!==void 0?!!e.manualDisabled:!!s?.manualDisabled,manualDisabledReason:e.manualDisabledReason??s?.manualDisabledReason??"",updatedAt:Date.now()};return this.accounts.set(t,a),this.activeUid||(this.activeUid=t),this.save(),a}delete(e){let t=this.accounts.delete(e);return this.activeUid===e&&(this.activeUid=this.accounts.keys().next().value||null),this.save(),t}getAuthWatchDirs(){return[...new Set([this.authDir,he.default.join(this.dshHome,"workbuddy2api-auths")].filter(Boolean))]}_computeAuthDirsFingerprint(e=this.getAuthWatchDirs()){let t=[];for(let s of e)if(!(!s||!ne.default.existsSync(s)))try{let a=ne.default.readdirSync(s).filter(o=>o.endsWith(".json")).sort();for(let o of a)try{let i=ne.default.statSync(he.default.join(s,o));t.push(`${s}|${o}|${i.mtimeMs}|${i.size}`)}catch{}}catch{}return t.join(";")}scanAuthDirsOnce(e=this.getAuthWatchDirs()){let t=this._computeAuthDirsFingerprint(e);if(t===this._lastAuthFingerprint)return{changed:!1,added:0,updated:0};this._lastAuthFingerprint=t;let s=0,a=0;for(let o of e){let i=this.importFromAuthDir(o,{updateExisting:!0});s+=i.added,a+=i.updated}if(s>0||a>0){if((!this.activeUid||!this.accounts.has(this.activeUid))&&this.accounts.size>0){let o=this.getAll().find(i=>!this.isAccountUnavailable(i));this.activeUid=o?.account?.uid||this.accounts.keys().next().value}return this.save(),console.log(`[account-store] auths \u76EE\u5F55\u70ED\u91CD\u8F7D\u5B8C\u6210: \u65B0\u589E ${s}, \u66F4\u65B0 ${a}`),{changed:!0,added:s,updated:a}}return{changed:!1,added:0,updated:0}}startAuthDirWatch(e=5e3,t=null){if(this._authWatchTimer)return;let s=t&&Array.isArray(t)?t:this.getAuthWatchDirs();this._lastAuthFingerprint=this._computeAuthDirsFingerprint(s),this._authWatchTimer=setInterval(()=>{try{this.scanAuthDirsOnce(s)}catch(a){console.warn("[account-store] auths \u76EE\u5F55\u70ED\u91CD\u8F7D\u8F6E\u8BE2\u5F02\u5E38:",a.message)}},Math.max(50,Number(e)||5e3)),this._authWatchTimer.unref&&this._authWatchTimer.unref()}stopAuthDirWatch(){this._authWatchTimer&&(clearInterval(this._authWatchTimer),this._authWatchTimer=null)}};var Xe=$(require("node:fs"),1),xs=$(require("node:path"),1);function Pe(n){return n.auth?.realm==="global"?V:ee}function ze(n){let e=Pe(n),t={Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:e,Referer:`${e}/`,"X-Requested-With":"XMLHttpRequest","User-Agent":"WorkBuddy/1.2.34 WorkBuddy/1.2.34 CLI/1.2.34"};return n.auth?.accessToken&&(t.Authorization=`Bearer ${n.auth.accessToken}`),n.account?.uid&&(t["X-User-Id"]=n.account.uid),n.account?.enterpriseId&&(t["X-Enterprise-Id"]=n.account.enterpriseId),t}async function it(n,e=fetch){if(n.auth?.realm==="global")return null;let s=`${Pe(n)}${la}`;try{let a=await e(s,{method:"GET",headers:ze(n)}),o=await a.json().catch(()=>({}));if(!a.ok||o.code!==0&&o.code!==200)return null;let i=o.data?.buddy;return!i||typeof i!="object"||!i.id?null:{id:i.id,name:i.name||"\u795E\u79D8\u5C0F\u732B"}}catch{return null}}async function as(n,e=fetch){let s=`${Pe(n)}${da}`,a=await e(s,{method:"POST",headers:ze(n),body:JSON.stringify({agree:!0})}),o=await a.json().catch(()=>({}));return a.ok&&(o.code===0||o.code===200)}async function qe(n,e=fetch){let s=`${Pe(n)}${ca}`;try{let a=await e(s,{method:"POST",headers:ze(n),body:JSON.stringify({})}),o=await a.json().catch(()=>({})),i=(o.msg||"").toLowerCase();return a.ok&&(o.code===0||o.code===200)?{ok:!0,credit:300,message:"\u9886\u517B\u7B2C\u4E00\u53EA\u5C0F\u732B\u6210\u529F\uFF0C\u83B7\u5F97 +300 \u79EF\u5206\uFF01"}:a.status===400&&i.includes("first_buddy task not completed yet")?{ok:!1,incomplete:!0,message:"\u9886\u517B\u524D\u7F6E\u95E8\u69DB\u672A\u8FBE\u6210(\u9700\u5148\u5B8C\u6210\u5BF9\u8BDD\u6D3B\u8DC3\u4E0A\u62A5)"}:{ok:!1,incomplete:!1,message:o.msg||`\u9886\u517B\u8BF7\u6C42\u5931\u8D25 (HTTP ${a.status})`}}catch(a){return{ok:!1,incomplete:!1,message:a.message}}}async function At(n,e=fetch){if(n.auth?.realm==="global")return{isGlobal:!0,state:"unsupported",message:"\u56FD\u9645\u7248\u8D26\u53F7\u65E0\u732B\u732B\u65C5\u884C\u4F53\u7CFB"};let s=`${Pe(n)}${oa}`;try{let a=await e(s,{method:"GET",headers:ze(n)}),o=await a.json().catch(()=>({}));if(!a.ok||o.code!==0&&o.code!==200)throw new Error(o.msg||`\u67E5\u8BE2\u65C5\u884C\u72B6\u6001\u5931\u8D25 (HTTP ${a.status})`);let i=o.data||{};return{state:i.state||"idle",dailyLimitReached:!!i.daily_limit_reached,recordId:i.record_id||0,rewardCredit:i.reward_credit||0}}catch(a){return{state:"error",error:a.message}}}async function St(n,e=4,t=fetch){let a=`${Pe(n)}${ia}`,o=await t(a,{method:"POST",headers:ze(n),body:JSON.stringify({location_id:e})}),i=await o.json().catch(()=>({}));return o.ok&&(i.code===0||i.code===200)?{ok:!0,locationId:e,message:`\u6210\u529F\u6D3E\u51FA\u732B\u732B\u524D\u5F80\u5730\u70B9 ${e}\uFF01`}:{ok:!1,message:i.msg||`\u6D3E\u51FA\u5931\u8D25 (HTTP ${o.status})`}}async function ns(n,e,t=fetch){let a=`${Pe(n)}${ra}`,o=await t(a,{method:"POST",headers:ze(n),body:JSON.stringify({record_id:e})}),i=await o.json().catch(()=>({}));if(o.ok&&(i.code===0||i.code===200)){let l=i.data?.reward_credit||0;return{ok:!0,rewardCredit:l,message:`\u9886\u53D6\u65C5\u884C\u5956\u52B1\u6210\u529F\uFF0C\u83B7\u5F97 +${l} \u79EF\u5206\uFF01`}}return{ok:!1,message:i.msg||`\u9886\u53D6\u65C5\u884C\u5956\u52B1\u5931\u8D25 (HTTP ${o.status})`}}async function Ke(n,e=fetch){if(n.auth?.realm==="global")return{status:"skipped",reason:"global_account_no_travel"};let t=await it(n,e);if(!t){await as(n,e);let o=await qe(n,e);if(!o.ok)return{status:"adopt_failed",detail:o.message};t=await it(n,e)}let s=await At(n,e);if(s.state==="error")return{status:"status_error",detail:s.error};let a={buddy:t,initialStatus:s,actions:[]};if(s.state==="arrived"){let o=await ns(n,s.recordId,e);a.actions.push({action:"claim",...o});let i=await At(n,e);if(i.state==="idle"&&!i.dailyLimitReached){let l=await St(n,4,e);a.actions.push({action:"depart",...l})}}else if(s.state==="idle")if(s.dailyLimitReached)a.actions.push({action:"skip",message:"\u4ECA\u65E5\u6D3E\u51FA\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650 (00:00 CST \u91CD\u7F6E)"});else{let o=await St(n,4,e);a.actions.push({action:"depart",...o})}else s.state==="traveling"&&a.actions.push({action:"skip",message:`\u732B\u732B\u6B63\u5728\u65C5\u884C\u4E2D (\u8BB0\u5F55ID: ${s.recordId})\uFF0C\u7B49\u5F85\u5230\u7AD9`});return{status:"ok",results:a}}var ls=$(require("node:crypto"),1);async function le(n,e=fetch){if(!n||!n.auth?.accessToken)return{ok:!1,status:"NO_TOKEN",message:"\u8D26\u53F7\u672A\u767B\u5F55\u6216\u65E0\u6709\u6548\u4EE4\u724C"};let t=n.auth?.realm==="global",s=t?V:X,o=`${s}${t?kt:na}`,i=3,l=null;for(let c=0;c<i;c++){c>0&&await new Promise(r=>setTimeout(r,c*800));try{let r=await e(o,{method:"POST",headers:{Authorization:`Bearer ${n.auth.accessToken}`,"Content-Type":"application/json",Accept:"application/json","X-User-Id":n.account?.uid||"","X-CodeBuddy-Request":"1",Origin:s,Referer:`${s}/`,"User-Agent":"WorkBuddy/5.11.3"},body:JSON.stringify({})}),d=await r.json().catch(()=>({})),u=d.msg||d.message||"",p=u.toLowerCase();if(r.ok&&(d.code===0||d.code===200))return{ok:!0,status:"SUCCESS",message:t?"\u8BD5\u7528\u989D\u5EA6\u9886\u53D6\u6210\u529F (+Trial)":"\u7B7E\u5230\u6210\u529F"};if(p.includes("\u5DF2\u7B7E\u5230")||p.includes("already")||p.includes("\u4ECA\u65E5\u5DF2\u5B8C\u6210")||p.includes("\u91CD\u590D\u7B7E\u5230")||d.code===10001||d.code===14001||d.code===14051)return{ok:!0,status:"ALREADY",message:t?"\u8BD5\u7528\u52A0\u901F\u5305\u6B64\u524D\u5DF2\u9886\u53D6\u8FC7":"\u4ECA\u65E5\u5DF2\u5B8C\u6210\u7B7E\u5230"};if(r.status>=500||r.status===429){l=u||`\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF (HTTP ${r.status}, code: ${d.code})`;continue}return{ok:!1,status:"FAIL",httpStatus:r.status,code:d.code,message:u||`\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF (HTTP ${r.status}, code: ${d.code})`}}catch(r){l=`\u7F51\u7EDC\u5F02\u5E38: ${r.message}`}}return{ok:!1,status:"ERROR",message:l||"\u7B7E\u5230\u8BF7\u6C42\u5931\u8D25"}}var Ca=$(require("node:crypto"),1);var Le="https://www.workbuddy.cn",Qn="WorkBuddy/5.5.6 WorkBuddy/5.5.6 CLI/2.137.1",is="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36",Zn="https://www.workbuddy.cn/space/d/o0KWYeynteVv06UnAZqIFm",rs={create_canvas:{kind:"canvas",target:1,title:"\u521B\u5EFA\u753B\u677F"},template_5:{kind:"template",target:5,title:"\u4F7F\u7528 5 \u4E2A\u6A21\u677F"},expert_5:{kind:"expert",target:5,title:"\u53EC\u5524 5 \u6B21\u4E13\u5BB6"},Expert_team_use_3:{kind:"team",target:3,title:"\u53EC\u5524 3 \u6B21\u4E13\u5BB6\u56E2"},skill_1:{kind:"skill",target:1,title:"\u5C1D\u9C9C\u70ED\u95E8\u6280\u80FD"},automation_1:{kind:"automation",target:1,title:"\u8BBE\u7F6E\u81EA\u52A8\u5316\u4EFB\u52A1"},playbook_prompt:{kind:"playbook",target:1,title:"\u63A2\u7D22\u4F18\u79C0\u7075\u611F"},Expert_lighthouse:{kind:"lighthouse",target:1,title:"\u4F53\u9A8C\u300C\u817E\u8BAF\u8F7B\u91CF\u4E91\u300D\u4E13\u5BB6"},Buddy_App:{kind:"buddy5",target:1,title:"\u4F53\u9A8C WorkBuddy \u300C\u53D1\u73B0\u5E94\u7528\u300D"},Buddy_App_QQ:{kind:"buddy5",target:1,title:"\u4F53\u9A8C\u4F01\u9E45\u6559\u5E08\u52A9\u624B"},Hp_Appearance:{kind:"skin",target:1,title:"\u66F4\u6362\u5916\u89C2\u76AE\u80A4"},chat_5:{kind:"chat",target:5,title:"\u548C AI \u804A\u5929 5 \u6B21"},Model_chat_GLM5_2:{kind:"glmchat",target:1,title:"\u4F53\u9A8C GLM-5.2 \u5BF9\u8BDD"},"Model_chat_GLM5.2":{kind:"glmchat",target:1,title:"\u4F53\u9A8C GLM-5.2 \u5BF9\u8BDD"},black_cat:{kind:"cat",target:3,nightOnly:!0,title:"\u591C\u732B\u5B50\u4EFB\u52A1 (23:00-08:00 CST)"},first_buddy:{kind:"buddyfirst",target:1,title:"\u9886\u517B\u7B2C\u4E00\u53EA AI \u5BA0\u7269"},RichMeow_Chat:{kind:"richmeow",target:1,title:"\u684C\u9762\u7AEF\u5BF9\u8BDD 1 \u6B21"},Library_read:{kind:"library",target:1,title:"\u4F53\u9A8C\u300C\u8D44\u6599\u5E93\u300D"},skill_share:{kind:"skillshare",target:1,title:"\u5206\u4EAB\u70ED\u95E8\u6280\u80FD\u7ED9\u597D\u53CB"},Sequential_Tasks_1:{kind:"minichat",target:1,title:"\u5C0F\u7A0B\u5E8F\u8F7B\u91CF\u5BF9\u8BDD 1 \u6B21"},school_season:{kind:"schoolseason",target:1,title:"\u5F00\u5B66\u5B63\u4E3B\u9898\u6D3B\u52A8\u4EFB\u52A1"},expert_use_maidehao:{kind:"fixed_expert",target:1,expertId:"ex_GDl31WahyIH0",title:"\u4F53\u9A8C\u300C\u4E2D\u56FD\u7535\u5546\u8FD0\u8425\u4E13\u5BB6\u300D"},expert_use_douyinyin:{kind:"fixed_expert",target:1,expertId:"ex_FbY5nlWTqDod",title:"\u4F53\u9A8C\u300C\u6296\u97F3\u7B56\u7565\u5E08\u300D"},expert_use_shangjia_xuanchuan:{kind:"fixed_expert",target:1,expertId:"ex_Weo3x2EZuSDm",title:"\u4F53\u9A8C\u300C\u5546\u5BB6\u5BA3\u4F20\u9875\u4E0E\u6D77\u62A5\u8BBE\u8BA1\u5E08\u300D"},expert_use_bowangwang:{kind:"fixed_expert",target:1,expertId:"ex_WZY136wV5aMt",title:"\u4F53\u9A8C\u300C\u76F4\u64AD\u7535\u5546\u6559\u7EC3\u300D"},WorkBuddy_Valorant:{kind:"fixed_expert",target:1,expertId:"ex_xQHHD1u5Jkua",title:"\u4F53\u9A8C\u300C\u65E0\u754F\u5951\u7EA6\u62FC\u8C46\u4E13\u5BB6\u300D"},wb_wechat_oa_subscribe_task:{unforgeable:!0,reason:"\u9700\u5173\u6CE8\u5FAE\u4FE1\u516C\u4F17\u53F7\u5916\u90E8\u56DE\u8C03"},Expert_Philanthropy:{unforgeable:!0,reason:"\u9700\u771F\u5B9E\u6350\u6B3E"}},Ta=[{id:"0",name:"\u5E7B\u706F\u7247"},{id:"2",name:"\u89C6\u9891\u751F\u6210"},{id:"4",name:"\u6DF1\u5EA6\u7814\u7A76"},{id:"6",name:"\u6587\u6863\u5904\u7406"},{id:"8",name:"\u6570\u636E\u5206\u6790"}],Aa=[{id:"ContentCreator",name:"\u5185\u5BB9\u521B\u4F5C\u4E13\u5BB6"},{id:"UiDesigner",name:"UI\u8BBE\u8BA1\u5E08"},{id:"DataAnalyticsReporter",name:"\u6570\u636E\u5206\u6790\u62A5\u544A\u5E08"},{id:"ChinaEcommerceOperationsExpert",name:"\u4E2D\u56FD\u7535\u5546\u8FD0\u8425\u4E13\u5BB6"},{id:"DouyinStrategist",name:"\u6296\u97F3\u7B56\u7565\u5E08"}],Sa=[{id:"CloudOpsTeam",name:"\u4E91\u8FD0\u7EF4\u56E2\u961F"},{id:"SoftwareCompany",name:"\u8F6F\u4EF6\u5F00\u53D1\u56E2\u961F"},{id:"TradingAgentTeam",name:"\u91CF\u5316\u4EA4\u6613\u56E2\u961F"}];function Ct(n,e){return Ca.default.createHash("md5").update(`${e}:${n}`).digest("hex").slice(0,36)}function eo(n){let e=n.account?.uid||"",t=n.account?.nickname||"",s=Date.now();return{timezone:"Asia/Shanghai",reportDelay:2e3,userId:e,username:t,userNickname:t,product:"SaaS",releaseDate:1789036585355,commit:"5f9692923c93033111c51ad7b003eb80204a9b75",ideName:"WorkBuddy",ideType:"WorkBuddy",ideVersion:"5.5.6",machineId:Ct(e,"machine"),sessionId:Ct(e,"session"),extName:"workbuddy-desktop",extVersion:"5.5.6",os:"win32",arch:"x64",osVersion:"10.0.26220",cpuCores:20,memorySize:24,timestamp:s,presentAt:s}}async function rt(n,e=fetch){if(n.auth?.realm==="global")return[];let s=`${ee}/v2/activity/growth/tasks`;try{let a=await e(s,{method:"GET",headers:{Authorization:`Bearer ${n.auth.accessToken}`,"X-User-Id":n.account?.uid||"",Accept:"application/json, text/plain, */*","User-Agent":"WorkBuddy/1.2.34"}}),o=await a.json().catch(()=>({}));return a.ok&&(o.code===0||o.code===200)?o.data?.tasks||[]:[]}catch{return[]}}async function to(n,e,t=fetch){if(n.auth?.realm==="global"||!e.length)return!0;let a=`${ee}/v2/activity/growth/tasks/accept`;try{return(await t(a,{method:"POST",headers:{Authorization:`Bearer ${n.auth.accessToken}`,"X-User-Id":n.account?.uid||"","Content-Type":"application/json","User-Agent":"WorkBuddy/1.2.34"},body:JSON.stringify({task_codes:e})})).ok}catch{return!1}}async function Ia(n,e,t=fetch){let s=n.account?.uid||"",a=n.auth?.accessToken||"";try{let o=`${ee}/activity/growth/tasks/${e}/claim`,i=await t(o,{method:"POST",headers:{Authorization:`Bearer ${a}`,"X-User-Id":s,Accept:"application/json, text/plain, */*","User-Agent":"WorkBuddy/1.2.34"}}),l=await i.json().catch(()=>({}));if(i.ok&&(l.code===0||l.code===200)){let c=l.data||{};return{ok:!0,already:!!c.already_claimed,credit:c.credit||0,energy:c.energy||0,message:c.already_claimed?"\u5956\u52B1\u5DF2\u5728\u8D26":`\u9886\u53D6\u6210\u529F (+${c.credit||0} \u79EF\u5206)`}}if(i.status===400){let c=`${Le}/activity/growth/tasks/${e}/claim`,r=await t(c,{method:"POST",headers:{Authorization:`Bearer ${a}`,Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:Le,Referer:`${Le}/profile/growth-center`,"x-client-platform":"web","User-Agent":is,"X-User-Id":s,"X-Domain":Le}}),d=await r.json().catch(()=>({}));if(r.ok&&(d.code===0||d.code===200)){let u=d.data||{};return{ok:!0,already:!!u.already_claimed,credit:u.credit||0,energy:u.energy||0,message:u.already_claimed?"\u5956\u52B1\u5DF2\u5728\u8D26":`Web\u7AEF\u964D\u7EA7\u9886\u53D6\u6210\u529F (+${u.credit||0} \u79EF\u5206)`}}}return{ok:!1,message:l.msg||`\u9886\u53D6\u5931\u8D25 (HTTP ${i.status})`}}catch(o){return{ok:!1,message:o.message}}}function so(n){let e=n.account?.uid||"",t=Date.now(),s=`wb-desk-${t}`,a=`${s}-req`,o=`${s}-msg`,i="deepseek-v4-flash";return[{eventCode:"agent_task_created",source:"LOCAL",name:"working",task_target:"local",mode:"craft",requestModelId:i,requestModelName:"DeepSeek V4 Flash",conversationId:s,messageId:o,userId:e},{eventCode:"chat_message_send",messageId:`${o}-assistant`,historyCount:0,traceId:a,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_request_send",inputLength:24,traceId:a,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_message_response",messageId:`${o}-assistant`,responseModelId:i,inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",firstTokenAt:t,traceId:a,conversationId:s,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_message_status",messageId:`${o}-assistant`,messageErrorCode:"0",traceId:a,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_request_response",mode:"craft",toolCallCount:0,inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",rootRequestId:a,parentConversationId:s,userId:e}]}function ao(n){let e=n.account?.uid||"",t="cb_y5Dy46tPQGGWtueMxXbe",s="\u4F01\u9E45\u6559\u5E08\u52A9\u624B";return[{eventCode:"buddyapp_discover_click",mode:"LOCAL",buddyId:t,buddyName:s,userId:e},{eventCode:"buddyapp_show",mode:"LOCAL",buddyId:t,buddyName:s,position:2,elementId:t,elementName:s,userId:e},{eventCode:"buddyapp_enter_click",mode:"LOCAL",buddyId:t,buddyName:s,position:2,elementId:t,elementName:s,isFirstPage:!0,userId:e},{eventCode:"buddyapp_auth_confirm_click",mode:"LOCAL",buddyId:t,buddyName:s,elementId:t,elementName:s,userId:e},{eventCode:"buddyapp_bindaccount_skip_click",mode:"LOCAL",buddyId:t,buddyName:s,elementId:t,elementName:s,userId:e}]}async function os(n,e,t=fetch){let s=eo(n),a=e.map(c=>({...c,...s})),o=ee,i=`${o}${ke}`;return(await t(i,{method:"POST",headers:{Authorization:`Bearer ${n.auth.accessToken}`,Accept:"application/json, text/plain, */*","Content-Type":"application/json;charset=UTF-8","User-Agent":Qn,"X-Domain":o,"X-Product":"SaaS","X-Request-ID":`${Ct(n.account.uid,"req")}${Date.now()%1e5}`,"X-User-Id":n.account?.uid||""},body:JSON.stringify(a)})).ok}async function no(n,e,t,s,a,o=fetch){let i=Date.now(),l=n.account?.uid||"",c={eventCode:e,timestamp:i,reportDelay:0,pageURL:t,elementId:s,elementName:a,os:"Win32",userAgent:is,machineId:Ct(l,"webmachine"),userId:l,userNickname:n.account?.nickname||""};return(await o(`${Le}${ke}`,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json","x-client-platform":"web",Origin:Le,Referer:t,"User-Agent":is,"X-User-Id":l,"X-Domain":Le},body:JSON.stringify([c])})).ok}async function Ea(n,e,t,s,a=fetch){let o=n.account?.uid||"",i=X,l=`${i}${ke}`,c=async r=>(await a(l,{method:"POST",headers:{Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:i,Referer:`${i}/`,"User-Agent":"WorkBuddy/1.2.34",Authorization:`Bearer ${n.auth.accessToken}`,"X-User-Id":o},body:JSON.stringify(r)})).ok;switch(t.kind){case"canvas":{let r=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"wbx_design_canvas_task_create",timestamp:r+p*200,reportDelay:0,conversationId:`wbx-conv-${r}-${p}`,requestId:`wbx-req-${r}-${p}`,source:"summon_keyword",isCustomModel:!1,name:"",inputLength:12,id:`wbx-canvas-${r}-${p}`,cost:0,isSuccessful:!0,userId:o}));return c(d)}case"template":{let r=Date.now(),d=Array.from({length:s},(u,p)=>{let h=Ta[p%Ta.length];return{eventCode:"agent_task_created_with_template",timestamp:r+p*200,reportDelay:0,isCustomModel:!0,id:h.id,name:h.name,requestId:`wb-tmpl-${r}-${p}`,conversationId:`wb-tmpl-conv-${r}-${p}`,userId:o}});return c(d)}case"expert":{let r=Date.now(),d=Array.from({length:s},(u,p)=>{let h=Aa[p%Aa.length];return{eventCode:"expert_actual_use",timestamp:r+p*200,reportDelay:0,mode:"CLOUD",id:h.id,name:h.name,expertTitle:h.name,expertType:"agent",source:"builtin",cost:0,characterCount:12,conversationId:`wb-exp-conv-${r}-${p}`,requestId:`wb-exp-req-${r}-${p}`,messageId:`wb-exp-msg-${r}-${p}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:o}});return c(d)}case"team":{let r=Date.now(),d=Array.from({length:s},(u,p)=>{let h=Sa[p%Sa.length];return{eventCode:"expert_actual_use",timestamp:r+p*200,reportDelay:0,mode:"CLOUD",id:h.id,name:h.name,expertTitle:h.name,expertType:"team",source:"builtin",cost:0,characterCount:12,conversationId:`wb-team-conv-${r}-${p}`,requestId:`wb-team-req-${r}-${p}`,messageId:`wb-team-msg-${r}-${p}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:o}});return c(d)}case"fixed_expert":{let r=Date.now(),d=t.expertId||"ex_GDl31WahyIH0",u=Array.from({length:s},(p,h)=>({eventCode:"expert_actual_use",timestamp:r+h*200,reportDelay:0,mode:"CLOUD",id:d,name:t.title||"\u6D3B\u52A8\u4E13\u5BB6",expertTitle:t.title||"\u6D3B\u52A8\u4E13\u5BB6",expertType:"agent",source:"builtin",cost:0,characterCount:12,conversationId:`wb-fexp-conv-${r}-${h}`,requestId:`wb-fexp-req-${r}-${h}`,messageId:`wb-fexp-msg-${r}-${h}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:o}));return c(u)}case"lighthouse":{let r=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"expert_actual_use",timestamp:r+p*200,reportDelay:0,mode:"CLOUD",id:"ex_2cvvUZQhDyeJ",name:"\u817E\u8BAF\u8F7B\u91CF\u4E91\u4E13\u5BB6",expertTitle:"\u817E\u8BAF\u8F7B\u91CF\u4E91\u4E13\u5BB6",type:"02-Engineering",expertType:"agent",version:"1.0.2",source:"builtin",cost:0,characterCount:12,conversationId:`wb-lh-conv-${r}-${p}`,requestId:`wb-lh-req-${r}-${p}`,messageId:`wb-lh-msg-${r}-${p}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:o}));return c(d)}case"skill":{let r=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"skill_info",timestamp:r+p*200,reportDelay:0,skillId:"skill_2096525080079265792",skillName:"pptx",action:"use",conversationId:`wb-skill-conv-${r}-${p}`,requestId:`wb-skill-req-${r}-${p}`,userId:o}));return c(d)}case"automation":{let r=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"automated_task_create_suc",timestamp:r+p*200,reportDelay:0,name:"\u6BCF\u5468\u4E94\u81EA\u52A8\u751F\u6210\u5468\u62A5",source:"manually",modelId:"deepseek-v4-flash",conversationId:`wb-auto-conv-${r}-${p}`,requestId:`wb-auto-req-${r}-${p}`,schedule:{type:"recurring",rrule:"FREQ=WEEKLY;BYDAY=FR;BYHOUR=9;BYMINUTE=0"},prompt:"\u6BCF\u5468\u4E94\u81EA\u52A8\u6574\u7406\u672C\u5468\u5DE5\u4F5C\uFF0C\u751F\u6210\u4E00\u4EFD\u5468\u62A5\u3002",userId:o}));return c(d)}case"playbook":{let r=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"playbook_prompt_send",timestamp:r+p*200,reportDelay:0,id:"worker-ledger-freedom-dashboard",name:"\u6253\u5DE5\u4EBA\u5C0F\u8D26\u672C",promptLength:20,isOfficial:1,source:"discover",conversationId:`wb-pb-conv-${r}-${p}`,requestId:`wb-pb-req-${r}-${p}`,userId:o}));return c(d)}case"skin":{let r=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"appearance_skin_apply",timestamp:r+p*200,reportDelay:0,action:"apply",source:"settings_close",id:"theme-tkmw7j",name:"\u548C\u5E73\u7CBE\u82F1\u6FC0\u6218\u91D1\u79CB",vipLevel:"free",series:"craft",userId:o}));return c(d)}case"chat":case"glmchat":case"cat":{let r=Date.now(),d=t.kind==="glmchat"||t.kind==="cat",u=Array.from({length:s},(p,h)=>({eventCode:"chat_request_send",timestamp:r+h*200,reportDelay:0,mode:t.kind==="cat"?"night":"craft",conversationId:`wb-chat-conv-${r}-${h}`,requestId:`wb-chat-req-${r}-${h}`,inputLength:12,requestModelId:d?"glm-5.2":"deepseek-v4-flash",requestModelName:d?"GLM-5.2":"DeepSeek V4 Flash",agentName:"default",agentType:"conversation",userId:o}));return c(u)}case"richmeow":{let r=so(n);return os(n,r,a)}case"buddy5":{let r=ao(n);return os(n,r,a)}case"buddyfirst":return!!(await qe(n,a))?.ok;case"skillshare":{let r=Date.now(),d="skill_2096525080079265792",u="pptx",p=[{eventCode:"skill_share_entry_click",skillId:d,skillName:u,skillType:"market",skillSource:"official",entry:"detail",status:"safe",actionSuccessful:!0,clickAt:r,userId:o},{eventCode:"skill_share_channel_action",skillId:d,skillName:u,skillType:"market",action:"wechat",panelAction:"click",panelType:"mini_program_card",isSuccessful:!0,cost:0,id:`share-${r}`,actionAt:r,userId:o},{eventCode:"skill_share_channel_action",skillId:d,skillName:u,skillType:"market",action:"wechat",panelAction:"success",panelType:"mini_program_card",isSuccessful:!0,cost:12,id:`share-${r}`,actionAt:r,userId:o},{eventCode:"skill_share_channel_action",skillId:d,skillName:u,skillType:"market",action:"link",panelAction:"success",panelType:"clipboard",isSuccessful:!0,cost:12,id:`share-${r}-link`,actionAt:r,userId:o}];return os(n,p,a)}case"minichat":case"schoolseason":{let r=Date.now(),d=`wb-mp-${r}`,u={eventCode:"chat_request_send",timestamp:r,reportDelay:0,source:"mini_program",ideName:"wx_app_cloud",ideType:"WorkBuddy_MP",extName:"workbuddy-mp",extVersion:"2.4.0",mode:"chat",conversationId:d,requestId:d,inputLength:12,mentionContexts:[],mentionContextCount:0,userId:o};return t.kind==="schoolseason"&&(u.activityId="school_open_day_2026"),c([u])}case"library":return no(n,"web_element_click",Zn,"library_doc_intro_click","\u8D44\u6599\u5E93\u4ECB\u7ECD\u70B9\u51FB",a);default:return!1}}function Je(n=new Date){let e=new Date(n.getTime()+288e5).getUTCHours();return e>=23||e<8}async function Ma(n,e=fetch){if(n?.auth?.realm==="global")return{ok:!0,skipped:!0};if(!Je())return{ok:!0,skipped:!0,reason:"outside_cst_night_window_23_08"};let t=rs.black_cat,s=await Ea(n,"black_cat",t,t.target||3,e);await new Promise(o=>setTimeout(o,1200));let a=await Ia(n,"black_cat",e);return{ok:s||a.ok,...a}}async function De(n,e=fetch){if(n.auth?.realm==="global")return{ok:!0,reason:"global_account_skipped"};let t=[],s=0,a=0,o=await rt(n,e);if(!o.length)return{ok:!1,message:"\u672A\u83B7\u53D6\u5230\u6210\u957F\u4EFB\u52A1\u5217\u8868"};let i=o.filter(c=>c.accept_status==="not_accepted").map(c=>c.task_code);i.length>0&&(await to(n,i,e),t.push({step:"accept_tasks",count:i.length,codes:i}),o=await rt(n,e));for(let c of o){let r=c.task_code,d=rs[r];if(!d||d.unforgeable)continue;let u=c.progress?.current||0,p=c.progress?.target||d.target||1;if(c.accept_status!=="claimed"&&c.accept_status!=="completed"&&u<p){let h=p-u;try{let w=await Ea(n,r,d,h,e);t.push({step:`lightup_${r}`,title:d.title||r,count:h,ok:w})}catch(w){t.push({step:`lightup_${r}`,title:d.title||r,ok:!1,error:w.message})}}}await new Promise(c=>setTimeout(c,1500));let l=await rt(n,e);for(let c of l){let r=c.task_code,d=rs[r]||{},u=c.progress?.current||0,p=c.progress?.target||d.target||1;if(c.accept_status==="completed"||u>=p&&c.accept_status!=="claimed"){let h=await Ia(n,r,e);h.ok&&(s+=h.credit||0,a+=h.energy||0,t.push({step:`claim_${r}`,title:c.title||d.title||r,credit:h.credit,message:h.message}))}}return{ok:!0,totalTasks:o.length,creditGained:s,energyGained:a,logs:t,summary:`\u6210\u957F\u4EFB\u52A1\u5168\u81EA\u52A8\u6536\u5272\u5B8C\u6210\uFF01\u672C\u6B21\u65B0\u5165\u8D26 +${s} \u79EF\u5206\uFF0C+${a} \u80FD\u91CF`}}function ct(n){return n.auth?.realm==="global"?V:ee}function Ra(n){return n.auth?.realm==="global"?V:X}function Ee(n,e){let t={Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:n,Referer:`${n}/`,"X-Requested-With":"XMLHttpRequest","User-Agent":"WorkBuddy/5.11.3 WorkBuddy/5.11.3 CLI/2.176.0"};return e.auth?.accessToken&&(t.Authorization=`Bearer ${e.auth.accessToken}`),e.account?.uid&&(t["X-User-Id"]=e.account.uid),e.account?.enterpriseId&&(t["X-Enterprise-Id"]=e.account.enterpriseId),t}function oo(n=new Date){let t=new Date(n.getTime()+288e5);return t.setUTCDate(t.getUTCDate()-1),t.toISOString().slice(0,10)}async function It(n,e=5,t=fetch){if(n.auth?.realm==="global")return{ok:!0,status:"skipped_global"};let s=n.account?.uid;if(!s)return{ok:!1,message:"\u8D26\u53F7\u7F3A\u5931 UID"};let a=Ra(n),o=`${a}${ke}`,i=Date.now(),l=`wb2api-conv-${i}`,c=[];for(let r=0;r<e;r++){let d=i+r*200;c.push({eventCode:"chat_request_send",timestamp:d,reportDelay:0,mode:"craft",conversationId:l,requestId:`${l}-${r}`,inputLength:16,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",isPlan:!1,isAutoExecuteTerminal:!1,isAutoModify:!1,codebaseEnable:!1,maxToken:0,maxSteps:0,temperature:0,maxRetries:0,mentionContexts:[],knowledgeId:[],knowledgeName:[],codebaseId:"",mentionContextCount:0,command:"",expertId:"",recommendId:"",skillId:"",skillCount:0,totalCount:0,fileUri:"",presentAt:d,traceId:"",rootRequestId:l,parentConversationId:l,agentName:"default",agentType:"conversation",userId:s})}try{let r=await t(o,{method:"POST",headers:Ee(a,n),body:JSON.stringify(c)}),d=await r.json().catch(()=>({}));return r.ok&&(d.code===0||d.code===200)?{ok:!0,burst:e,message:`\u6210\u529F\u4E0A\u62A5 ${e} \u6761\u5BF9\u8BDD\u6D3B\u8DC3\u4E8B\u4EF6 (\u70B9\u4EAE\u6D3B\u8DC3\u4E0E\u9886\u517B\u95E8\u69DB)`}:{ok:!1,message:d.msg||`\u4E0A\u62A5\u5931\u8D25 (HTTP ${r.status})`}}catch(r){return{ok:!1,message:`\u4E0A\u62A5\u5F02\u5E38: ${r.message}`}}}async function Ba(n,e,t,s=fetch){let a=Ra(n),o=[e,e.startsWith("/v2/")?e.slice(3):`/v2${e}`];try{let i={},l=0;for(let c=0;c<o.length;c++){let r=await s(`${a}${o[c]}`,{method:"POST",headers:Ee(a,n),body:JSON.stringify({})});if(l=r.status,!(r.status===404&&c<o.length-1)){if(i=await r.json().catch(()=>({})),r.ok&&(i.code===0||i.code===200)){let d=Number(i.data?.credit||0);return{ok:!0,credit:d,message:`${t}\u9886\u53D6\u6210\u529F\uFF0C\u83B7\u5F97 +${d} \u79EF\u5206\uFF01`}}break}}return{ok:!1,message:i.msg||`${t}\u5DF2\u9886\u6216\u5F53\u524D\u65E0\u53EF\u9886${l?` (${l})`:""}`}}catch(i){return{ok:!1,message:i.message}}}async function Me(n,e=fetch){return Ba(n,ba,"\u65B0\u624B\u793C\u5305",e)}async function Re(n,e=fetch){return Ba(n,ya,"\u6D3B\u52A8\u8865\u507F",e)}async function Et(n,e=fetch){let t=ct(n),s=`${t}${ua}`;try{let a=await e(s,{method:"GET",headers:Ee(t,n)}),o=await a.json().catch(()=>({}));if(!a.ok||o.code!==0&&o.code!==200)return{days:0,redemptionStatus:null,makeupCards:{balance:0,max:0}};let i=o.data||{};return{days:i.streak?.days||0,redemptionStatus:i.redemption_status||null,makeupCards:i.makeup_cards||{balance:0,max:0}}}catch{return{days:0,redemptionStatus:null,makeupCards:{balance:0,max:0}}}}async function cs(n,e,t=fetch){let s=ct(n),a=`${s}${pa}`,o=`redeem-${e}-${ls.default.randomUUID()}`;try{let i=await t(a,{method:"POST",headers:Ee(s,n),body:JSON.stringify({tier:e,client_token:o})}),l=await i.json().catch(()=>({}));if(i.ok&&(l.code===0||l.code===200)){let c=l.data||{};return{ok:!0,tier:e,creditGranted:c.credit_granted||0,energyGranted:c.energy_granted||0,cardsGranted:c.cards_granted||0,chancesGranted:c.chances_granted||0,message:`\u6210\u529F\u5151\u6362 ${e} \u91CC\u7A0B\u7891\u5956\u52B1\uFF1A+${c.credit_granted||0} \u79EF\u5206\uFF0C\u9001 ${c.chances_granted||0} \u6B21\u62BD\u5956\uFF01`}}return{ok:!1,tier:e,message:l.msg||`\u5151\u6362 ${e} \u5931\u8D25`}}catch(i){return{ok:!1,tier:e,message:i.message}}}async function lt(n,e=fetch){let t=ct(n),s=`${t}${ma}`;try{let a=await e(s,{method:"GET",headers:Ee(t,n)}),o=await a.json().catch(()=>({}));return a.ok&&(o.code===0||o.code===200)&&o.data?.balance||0}catch{return 0}}async function ds(n,e=fetch){let t=ct(n),s=`${t}${ha}`,a=`draw-${ls.default.randomUUID()}`;try{let o=await e(s,{method:"POST",headers:Ee(t,n),body:JSON.stringify({client_token:a})}),i=await o.json().catch(()=>({}));if(o.ok&&(i.code===0||i.code===200)){let l=i.data||{};return{ok:!0,prizeName:l.prize_name||"\u7CBE\u7F8E\u5956\u54C1",prizeType:l.prize_type||"credit",creditAmount:l.credit_amount||0,message:`\u62BD\u4E2D [${l.prize_name||"\u5956\u52B1"}] (+${l.credit_amount||0} \u79EF\u5206)`}}return{ok:!1,message:i.msg||"\u62BD\u5956\u672A\u4E2D\u6216\u6B21\u6570\u5DF2\u8017\u5C3D"}}catch(o){return{ok:!1,message:o.message}}}async function us(n,e=fetch){if(n.auth?.realm==="global")return{ok:!1,reason:"skipped_global"};try{if(((await Et(n,e)).makeupCards?.balance||0)<=0)return{ok:!1,reason:"no_cards"};let s=ct(n),i=(await(await e(`${s}${fa}`,{method:"GET",headers:Ee(s,n)})).json().catch(()=>({}))).data?.cells||[],l=oo(),c=i.find(r=>r.date&&r.date.startsWith(l));if(c&&c.score===0){let r=await e(`${s}${ga}`,{method:"POST",headers:Ee(s,n),body:JSON.stringify({target_date:l})}),d=await r.json().catch(()=>({}));if(r.ok&&(d.code===0||d.code===200))return{ok:!0,patchedDate:l,message:`\u6210\u529F\u4F7F\u7528\u8865\u7B7E\u5361\u62EF\u6551\u6628\u65E5 (${l}) \u8FDE\u767B\uFF01`}}return{ok:!1,reason:"no_missed_day"}}catch(t){return{ok:!1,error:t.message}}}async function Mt(n,e=fetch){let t=[],s=0,a=await le(n,e);if(t.push({step:"checkin",...a}),n.auth?.realm==="global"){let w=await Me(n,e);w.ok&&w.credit&&(s+=w.credit),t.push({step:"claim_gift",...w});let y=await Re(n,e);return y.ok&&y.credit&&(s+=y.credit),t.push({step:"claim_compensation",...y}),{realm:"global",totalCreditsGained:s,log:t,summary:s>0?`\u56FD\u9645\u7248\u8BD5\u7528/\u8865\u507F\u5DF2\u5904\u7406\uFF0C\u7D2F\u8BA1 +${s} \u79EF\u5206`:a.message||"\u56FD\u9645\u7248\u8BD5\u7528\u798F\u5229\u5904\u7406\u5B8C\u6BD5"}}let o=await It(n,5,e);t.push({step:"report_active",...o});let i=await Me(n,e);i.ok&&i.credit&&(s+=i.credit),t.push({step:"claim_gift",...i});let l=await Re(n,e);l.ok&&l.credit&&(s+=l.credit),t.push({step:"claim_compensation",...l});let c=await Ke(n,e);if(c.results?.actions)for(let w of c.results.actions)w.action==="claim"&&w.rewardCredit&&(s+=w.rewardCredit);t.push({step:"cat_travel",...c});let r=await Et(n,e);t.push({step:"streak_info",streakDays:r.days,makeupCards:r.makeupCards?.balance||0});let d=r.redemptionStatus;if(d){let w=["7d","14d","28d"];for(let y of w){let v=`tier_${y}_status`;if(d[v]==="available"){let C=await cs(n,y,e);C.ok&&C.creditGranted&&(s+=C.creditGranted),t.push({step:`redeem_${y}`,...C})}}}let u=await lt(n,e),p=0;for(;u>0&&p<10;){p++;let w=await ds(n,e);w.ok&&w.creditAmount&&(s+=w.creditAmount),t.push({step:`draw_lottery_${p}`,...w}),u=await lt(n,e)}let h=await us(n,e);h.ok&&t.push({step:"makeup_card",...h});try{let w=await De(n,e);w.ok&&w.creditGained&&(s+=w.creditGained),t.push({step:"growth_tasks",...w})}catch(w){t.push({step:"growth_tasks",ok:!1,error:w.message})}return{realm:"cn",totalCreditsGained:s,log:t,summary:`\u798F\u5229\u4E0E\u6210\u957F\u4EFB\u52A1\u5168\u5957\u62C9\u6EE1\uFF01\u7D2F\u8BA1\u5230\u8D26 +${s} \u79EF\u5206`}}async function xe(n,e){if(!n||n.auth?.realm!=="global")return{ok:!1,claimed:!1,message:"\u4EC5\u56FD\u9645\u7248 (global) \u8D26\u53F7\u652F\u6301\u9886\u53D6 Trial \u52A0\u6CB9\u5305"};let t=async()=>{let i=e?e.buildHeaders(n,!1):{Authorization:`Bearer ${n.auth.accessToken}`,"Content-Type":"application/json",Accept:"application/json","X-CodeBuddy-Request":"1",Origin:V,Referer:`${V}/`},l=await fetch(`${V}${kt}`,{method:"POST",headers:i,body:JSON.stringify({}),signal:AbortSignal.timeout(12e3)}),c=await l.json().catch(()=>({}));return{res:l,data:c}},{res:s,data:a}=await t();if(s.status===401&&e&&n.auth?.refreshToken)try{await e.refreshToken(n);let i=await t();s=i.res,a=i.data}catch{}return a.code===14051||typeof a.msg=="string"&&/already|14051|已领取/i.test(a.msg)?{ok:!0,claimed:!1,message:"\u8BE5\u56FD\u9645\u7248\u8D26\u53F7\u5DF2\u9886\u8FC7 Trial \u52A0\u6CB9\u5305\uFF08\u65E0\u9700\u91CD\u590D\u9886\u53D6\uFF09"}:!s.ok||a.code!==0&&a.code!==200?{ok:!1,claimed:!1,message:a.msg||`\u9886\u53D6\u5931\u8D25 (HTTP ${s.status})`}:{ok:!0,claimed:!0,message:"\u6210\u529F\u9886\u53D6\u56FD\u9645\u7248 IDE Trial \u52A0\u901F\u79EF\u5206\u5305\uFF01",data:a.data}}var hs=$(require("node:crypto"),1);var Ve=`${X}/portal/activity/school`,io=`${X}/portal/activity/freshman`,ro=`${X}/portal/activity/teacher`,ps="school_open_day_2026",lo="Mozilla/5.0 (Linux; Android 14; MicroMessenger/8.0.49 WeChat/0.8.0 MiniProgramEnv/android; wkbrowser xweb)",co="WorkBuddy/5.5.6 WorkBuddy/5.5.6 CLI/2.137.1",uo={school_credit_6:{label:"6\u79EF\u5206",type:"credit"},school_credit_66:{label:"66\u79EF\u5206",type:"credit"},school_voucher_luckin:{label:"\u745E\u5E78\u5496\u556115\u5143\u5238",type:"voucher"},school_voucher_kfc_ok:{label:"\u80AF\u5FB7\u57FAOK\u9910\u5238",type:"voucher"},school_voucher_kfc_ice:{label:"\u80AF\u5FB7\u57FA\u51B0\u6DC7\u6DCB\u5238",type:"voucher"},school_voucher_kugou:{label:"\u9177\u72D7\u4F1A\u5458\u6708\u5361\u5238",type:"voucher"}};function ms(n,e){return hs.default.createHash("md5").update(`${e}:${n||""}`).digest("hex").slice(0,36)}function po(n,e={}){return{Authorization:`Bearer ${n}`,Accept:"application/json","Content-Type":"application/json","User-Agent":lo,...e}}async function de(n,e,t="GET",s=null,a=fetch,o={}){let i=await a(n,{method:t,headers:po(e,o),...s!==null?{body:JSON.stringify(s)}:{},signal:AbortSignal.timeout(15e3)}),l=await i.json().catch(()=>({}));return{status:i.status,ok:i.ok&&l?.code===0,data:l}}async function Rt(n,e=fetch){if(!n||n.auth?.realm==="global")return{ok:!0,skipped:!0,reason:"global_account_skipped",inPeriod:!1,tasks:[]};let t=n.auth?.accessToken||"";if(!t)return{ok:!1,error:"\u8D26\u53F7\u7F3A\u5C11\u6709\u6548 accessToken"};try{let s=await de(`${Ve}/tasks`,t,"GET",null,e);if(!s.ok)return{ok:!1,status:s.status,error:s.data?.message||s.data?.msg||`HTTP ${s.status}`};let a=s.data?.data||{},o=await de(`${Ve}/config`,t,"GET",null,e).catch(()=>null),i=await de(`${io}/profile`,t,"GET",null,e).catch(()=>null),l=await de(`${ro}/profile`,t,"GET",null,e).catch(()=>null);return{ok:!0,inPeriod:!!a.in_period,tasks:a.tasks||[],chance:o?.ok?o.data?.data?.chance||{}:{},freshman:i?.ok?i.data?.data:null,teacher:l?.ok?l.data?.data:null}}catch(s){return{ok:!1,error:s.message}}}async function mo(n,e=fetch){try{let s=(await de(`${X}/v2/operation-platform/market/expert/list`,n,"POST",{edition_mode:"all,domestic",page:1,page_size:20,sort_by:"use_count",sort_order:"desc",categories:["16-BackToSchool"],expert_type:"agent"},e)).data?.data?.experts||[];for(let a of s)if(a?.expert_id){let o=typeof a.display_name_zh=="object"?a.display_name_zh?.zh:a.display_name_zh;return{id:a.expert_id,name:o||a.expert_id}}}catch{}return{id:"ex_jB0dyFIQJEWa",name:"\u8BBA\u5C0F\u821F"}}function ho(n){let e=n.account?.uid||"",t=n.account?.nickname||"",s=Date.now(),a=`wbdesk-${s}`,o={timezone:"Asia/Shanghai",reportDelay:2e3,userId:e,username:t,userNickname:t,product:"SaaS",releaseDate:1789036585355,commit:"5f9692923c93033111c51ad7b003eb80204a9b75",ideName:"WorkBuddy",ideType:"WorkBuddy",ideVersion:"5.5.6",machineId:ms(e,"machine"),sessionId:ms(e,"session"),extName:"workbuddy-desktop",extVersion:"5.5.6",os:"win32",arch:"x64",osVersion:"10.0.26220",cpuCores:20,memorySize:24,timestamp:s,presentAt:s,activityId:ps};return[{eventCode:"agent_task_created",source:"LOCAL",name:"working",task_target:"local",mode:"craft",conversationId:a,messageId:a,...o},{eventCode:"chat_message_send",messageId:`${a}-assistant`,traceId:a,rootRequestId:a,parentConversationId:a,agentName:"cli",agentType:"main",...o},{eventCode:"chat_request_send",inputLength:24,traceId:a,rootRequestId:a,parentConversationId:a,agentName:"cli",agentType:"main",...o},{eventCode:"chat_message_response",messageId:`${a}-assistant`,responseModelId:"fast-model",inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",firstTokenAt:s,traceId:a,conversationId:a,rootRequestId:a,parentConversationId:a,...o},{eventCode:"chat_message_status",messageId:`${a}-assistant`,messageErrorCode:"0",traceId:a,rootRequestId:a,parentConversationId:a,...o},{eventCode:"chat_request_response",mode:"craft",toolCallCount:0,inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",rootRequestId:a,parentConversationId:a,...o}]}async function Bt(n,e={}){let t=e.fetchFn||fetch;if(!n||n.auth?.realm==="global")return{ok:!0,skipped:!0,reason:"global_account_skipped",prizes:[],creditGained:0};let s=n.account?.uid||"",a=n.auth?.accessToken||"";if(!a)return{ok:!1,error:"\u8D26\u53F7\u7F3A\u5C11\u6709\u6548 token"};let o=await Rt(n,t);if(!o.ok)return o;if(!o.inPeriod)return{ok:!0,inPeriod:!1,skipped:!0,message:"\u5F00\u5B66\u5B63\u6D3B\u52A8\u5F53\u524D\u672A\u5728\u5468\u671F\u5185 (in_period=false)",prizes:[],creditGained:0};let i=[];for(let p of o.tasks){let h=p.task_code,w=String(p.status||"").toLowerCase();if(!h||w==="claimed"||h==="task_student_verify")continue;if(w==="pending"&&await de(`${Ve}/tasks/${h}/viewed`,a,"POST",{},t).catch(()=>{}),w!=="completed"){if(h==="share_invite")await de(`${Ve}/tasks/share-complete`,a,"POST",{channel:"wechat"},t).catch(()=>{}),i.push({code:h,action:"share-complete"});else if(h==="chat_3_times"){let v=Math.max(1,(p.target_count||3)-(p.progress||0));for(let C=0;C<v;C++){let A=`wbmp-${Date.now()}-${C}`;await de(`${X}${ke}`,a,"POST",[{eventCode:"chat_request_send",timestamp:Date.now(),reportDelay:0,source:"mini_program",ideName:"wx_app_cloud",ideType:"WorkBuddy_MP",extName:"workbuddy-mp",extVersion:"SaaS",mode:"chat",conversationId:A,requestId:A,inputLength:12,activityId:ps,userId:s}],t).catch(()=>{})}i.push({code:h,action:"mini_chat",count:v})}else if(h==="desktop_chat_1_time")await de(`${ee}${ke}`,a,"POST",ho(n),t,{"X-Product":"SaaS","User-Agent":co}).catch(()=>{}),i.push({code:h,action:"desktop_seq"});else if(h==="expert_use"){let v=await mo(a,t),C=`wbexp-${Date.now()}`;await de(`${X}${ke}`,a,"POST",[{eventCode:"expert_actual_use",timestamp:Date.now(),reportDelay:0,source:"mini_program",ideName:"wx_app_cloud",ideType:"WorkBuddy_MP",extName:"workbuddy-mp",extVersion:"SaaS",machineId:ms(s,"machine"),userId:s,userNickname:n.account?.nickname||"",id:v.id,name:v.id,expertTitle:v.name,type:"send_message",characterCount:12,expertType:"agent",conversationId:C,activityId:ps}],t).catch(()=>{}),i.push({code:h,action:"expert_use",expert:v.name})}}(await de(`${Ve}/tasks/${h}/claim`,a,"POST",{},t).catch(()=>null))?.ok&&i.push({code:h,action:"claim",ok:!0})}let l=[],c=0,d=(await Rt(n,t)).chance?.balance||0,u=0;for(;d>0&&u<20;){u++;let p=await de(`${Ve}/wheel/draw`,a,"POST",{draw_uuid:hs.default.randomUUID()},t).catch(()=>null);if(!p||p.data?.code===40900||!p.ok)break;let h=p.data?.data||{},w=h.prize_code||"?",y=Number(h.credit_amount||0);c+=y;let v=uo[w];l.push({prizeCode:w,credit:y,label:v?v.label:w}),d=Number(h.chance_balance??d-1)}return{ok:!0,inPeriod:!0,logs:i,prizes:l,creditGained:c,summary:`\u5F00\u5B66\u5B63\u6267\u884C\u5B8C\u6BD5: \u5B8C\u6210\u52A8\u4F5C ${i.length} \u9879, \u8F6C\u76D8\u62BD\u5956 ${l.length} \u6B21 (+${c} \u79EF\u5206)`}}var Pa="no healthy account available in pool; check /status or retry later";function fs(n,e){return n.includes(`"code":${e}`)||n.includes(`"code": ${e}`)||n.includes(`"code":"${e}"`)||n.includes(`"code": "${e}"`)||n.includes(`"code":'${e}'`)}function fo(n=""){let e=String(n).toLowerCase();return fs(e,"11133")||e.includes("model_param_invalid")||e.includes("invalid request parameters")||e.includes("request parameters do not meet the current model requirements")}function gs(n=""){let e=String(n).toLowerCase();return fs(e,"11135")||e.includes("invalid_image_data")||e.includes("replace the image")}function La(n=""){let e=String(n).toLowerCase();return fs(e,"11102")||e.includes("model_not_found")||e.includes("model not found")||e.includes("does not exist")||e.includes("unsupported model")}function Da(n={}){let e=Array.isArray(n?.messages)?n.messages:[];for(let t of e)if(!(!t||!Array.isArray(t.content))){for(let s of t.content)if(s?.type==="image_url"||s?.type==="image"||s?.type==="input_image")return!0}return!1}function bs(n,e="",t={}){if(fo(e))return t.hasImage&&t.modelInCatalog&&!t.modelSupportsImages?`model ${t.model||""} does not support images; pick one with supports_images=true from /v1/models`:"request parameters were rejected by the model provider; check message format and model capabilities";if(gs(e))return"image data rejected by upstream; use a real/valid image, may need a new conversation";switch(n){case P.PROMPT_TOO_LONG:return"request context exceeds the model's limit; reduce history/message size";case P.IMAGE_INVALID:return"image request was rejected by upstream; check image_url format and image data";case P.WAF_BLOCK:return"upstream WAF blocked the gateway; retry after the block window";case P.SOFT_RATE:return"rate limited by upstream; retry after reset";case P.ACCOUNT_FAULT:return"account-level fault at upstream (auth/quota state); the gateway will rotate or disable this account";case P.SESSION_DEAD:return"account session expired at upstream; the account is disabled until re-login";case P.HARD_CREDIT:return"account credits exhausted at upstream; waiting for daily check-in to restore";case P.MODEL_BLOCKED:return"upstream has no such model on this backend; switch model or retry on another account";case P.CONTENT_BLOCKED:return"request content was rejected by content policy; adjust the prompt and retry";default:return""}}function Oa(n,e={},t=null){if(!n||typeof n!="object"||!n.error||n.error.gateway_hint)return null;let s=JSON.stringify(n),a=P.NONE;typeof t=="function"&&(a=t(400,s));let o=n.error.message||s,i=bs(a,o,e);return i?{...n,error:{...n.error,gateway_hint:i}}:null}function Na(n){if(!n||typeof n!="object")return 0;let e=n.reset_at??n.resetAt??n.next_reset_at??n.nextResetAt;if(e==null||e==="")return 0;if(typeof e=="number"&&Number.isFinite(e))return e<1e11?Math.floor(e*1e3):Math.floor(e);let t=String(e).trim();if(/^\d+$/.test(t)){let a=Number(t);return a<1e11?a*1e3:a}let s=Date.parse(t);return Number.isNaN(s)?0:s}function ys(n=Date.now()){let t=new Date(n+288e5);return t.setUTCHours(24,0,0,0),t.getTime()-288e5}var go=900*1e3,bo=300*1e3,yo=60*1e3,ko=7200*1e3,wo=60*1e3,xo=2,vo=6*3600*1e3,_o=24*3600*1e3,$a=5,ks=300*1e3,ws=24*3600*1e3,To=100,Ao=1800*1e3,So=.5,Co=5,Io=1800*1e3,Eo=300*1e3;function fe(n=""){return String(n).replace(/^(cn|global|solo|trae):/i,"")}function Ha(){let n=new Date(Date.now()+288e5);return{date:n.toISOString().slice(0,10),hour:n.getUTCHours(),slot:`${n.toISOString().slice(0,10)}-${n.getUTCHours()}`}}var vs=class{constructor(e=wo,t=xo){this.windowMs=e,this.threshold=t,this.hits=new Map,this.until=0}active(e=Date.now()){return e<this.until}noteWaf(e,t=Date.now()){if(this.active(t))return!0;e&&this.hits.set(e,t);for(let[s,a]of this.hits.entries())t-a>this.windowMs&&this.hits.delete(s);return this.hits.size>=this.threshold?(this.until=t+this.windowMs,this.hits.clear(),console.warn(`[waf-ip] 60s \u5185 ${this.threshold}+ \u4E0D\u540C\u8D26\u53F7\u547D\u4E2D 403\uFF0C\u542F\u7528 IP \u7EA7\u6B62\u635F\u81F3 ${new Date(this.until).toISOString()}`),!0):!1}},_s=class{constructor(){this.until=0}active(e=Date.now()){return e<this.until}trigger(e=Date.now()){return this.active(e)||(this.until=ys(e)),this.until}},Pt=class{constructor(e,t={}){this.store=e,this.client=t.client||null,this.configStore=t.configStore||null,this.alertManager=t.alertManager||null,this.maxInFlightCN=t.maxInFlightCN||3,this.maxInFlightGlobal=t.maxInFlightGlobal||2,this.queueTimeoutMs=t.queueTimeoutMs??5e3,this.circuitBreakers=new Map,this.modelBreakers=new Map,this.routeModelBreakers=new Map,this.inFlight=new Map,this._activeLeases=new Map,this._leaseSeq=0,this.inFlightRequests=new Map,this.accountCredits=new Map,this.modelCosts=new Map,this.exploreLast=new Map,this.lastUsedAt=new Map,this.usedSeq=new Map,this._pickSeq=0,this._compRecoveryAt=new Map,this._welfareCatchupDate="",this.stickyMap=new Map,this.accountStats=new Map,this.consecutiveFails=new Map,this.waiters=[],this.wafIPGate=new vs,this.degradeGate=new _s,this._executedScheduleSlots=new Set,this.checkinRecords=new Map,this.checkinHistory=[];let s=t.dshHome||e?.dshHome||"";this.statePath=t.statePath===!1?"":t.statePath||(s?xs.default.join(s,".workbuddy2api-state.json"):""),this._stateSaveTimer=null,this._loadState(),this._hydrateCreditsFromStore(),this.autoTimer=null,this.scheduleTimer=null,this.keepaliveTimer=null}_loadState(){if(this.statePath)try{if(!Xe.default.existsSync(this.statePath))return;let e=JSON.parse(Xe.default.readFileSync(this.statePath,"utf8")),t=Date.now();if(e.degradeUntil&&e.degradeUntil>t&&(this.degradeGate.until=Number(e.degradeUntil)),e.circuitBreakers&&typeof e.circuitBreakers=="object")for(let[s,a]of Object.entries(e.circuitBreakers))a&&a.cooldownUntil>t&&this.circuitBreakers.set(s,a);if(e.modelBreakers&&typeof e.modelBreakers=="object")for(let[s,a]of Object.entries(e.modelBreakers))a&&a.cooldownUntil>t&&this.modelBreakers.set(s,a);if(e.accountCredits&&typeof e.accountCredits=="object")for(let[s,a]of Object.entries(e.accountCredits))a&&typeof a=="object"&&this.accountCredits.set(s,a);if(e.modelCosts&&typeof e.modelCosts=="object")for(let[s,a]of Object.entries(e.modelCosts))a&&typeof a=="object"&&t-Number(a.observedAt||0)<=ws&&this.modelCosts.set(s,a);if(typeof e.welfareCatchupDate=="string"&&(this._welfareCatchupDate=e.welfareCatchupDate),e.checkinRecords&&typeof e.checkinRecords=="object"){let s=new Date(Date.now()+288e5).toISOString().slice(0,10);for(let[a,o]of Object.entries(e.checkinRecords))o&&o.date===s&&this.checkinRecords.set(a,o)}Array.isArray(e.checkinHistory)&&(this.checkinHistory=e.checkinHistory.slice(-60))}catch(e){console.warn("[scheduler] \u8BFB\u53D6\u6301\u4E45\u5316\u8FD0\u884C\u72B6\u6001\u5F02\u5E38:",e.message)}}_hydrateCreditsFromStore(){if(this.store?.getAll)for(let e of this.store.getAll()){let t=e?.account?.uid;if(!(!t||this.accountCredits.has(t))&&e.balance&&typeof e.balance.remain=="number"){let s=Number(this.configStore?.get?.("expiringSoonHours")||168),a=this._extractExpiringBuckets(e.balance.packages,s);this.updateAccountCredits(t,e.balance.remain,e.balance.expiringRemain||0,e.balance.earliestExpireAt||0,a)}}}noteModelCost(e,t,s,a=0){let o=fe(t),i=Number(s);if(!e||!o||!Number.isFinite(i)||i<0)return;let l=Math.max(0,Number(a||0)),c=i<=0?0:l>0?i/(l/1e3):i;this.modelCosts.set(`${e}::${o}`,{costPer1k:c,observedAt:Date.now()}),this._scheduleSaveState()}getModelCostTier(e,t,s=Date.now()){let a=fe(t);if(!e||!a)return{tier:1,costPer1k:0};let o=`${e}::${a}`,i=this.modelCosts.get(o);return i?s-Number(i.observedAt||0)>ws?(this.modelCosts.delete(o),{tier:1,costPer1k:0}):Number(i.costPer1k||0)<=0?{tier:0,costPer1k:0}:{tier:2,costPer1k:Number(i.costPer1k)}:{tier:1,costPer1k:0}}hasMoreUrgentExpiring(e,t="",s=null){if(!e)return!1;let a=Date.now(),o=fe(t),i=this.store.getAll().filter(d=>!this.isAccountUnavailable(d));if(o)for(let d of i){let u=d.account.uid,p=d.auth?.realm==="global"?"global":"cn";if(!(s&&s!==p)&&!this.isCoolingDown(u,o)&&!(this.getInFlight(u)>=this.getLimitForAccount(d))&&this.getModelCostTier(u,o,a).tier===0)return!1}let l=0,c=[];for(let d of i){let u=d.account.uid,p=d.auth?.realm==="global"?"global":"cn";if(s&&s!==p||this.isCoolingDown(u,o)||this.getInFlight(u)>=this.getLimitForAccount(d))continue;let h=this._getActiveCreditInfo(u,a);if(!h||h.remain<=0)continue;let w=Number(h.earliestExpireAt>0?h.earliestExpireAt:h.nextExpireAt||0);(h.expiringRemain>0||w>0)&&(c.push({uid:u,expAt:w}),w>0&&(!l||w<l)&&(l=w))}if(c.length===0)return!1;let r=l>0?l+3600*1e3:0;return!c.some(d=>d.uid===e&&(!r||d.expAt>0&&d.expAt<=r))}flushState(){if(this._stateSaveTimer&&(clearTimeout(this._stateSaveTimer),this._stateSaveTimer=null),!!this.statePath)try{let e=Date.now(),t={};for(let[d,u]of this.circuitBreakers.entries())u&&u.cooldownUntil>e&&(t[d]=u);let s={};for(let[d,u]of this.modelBreakers.entries())u&&u.cooldownUntil>e&&(s[d]=u);let a={};for(let[d,u]of this.accountCredits.entries())a[d]=u;let o={};for(let[d,u]of this.modelCosts.entries())u&&e-Number(u.observedAt||0)<=ws&&(o[d]=u);let i={},l=new Date(e+8*3600*1e3).toISOString().slice(0,10);for(let[d,u]of this.checkinRecords.entries())u&&u.date===l&&(i[d]=u);let c={savedAt:e,degradeUntil:this.degradeGate.active(e)?this.degradeGate.until:0,circuitBreakers:t,modelBreakers:s,accountCredits:a,modelCosts:o,welfareCatchupDate:this._welfareCatchupDate,checkinRecords:i,checkinHistory:this.checkinHistory.slice(-60)};Xe.default.mkdirSync(xs.default.dirname(this.statePath),{recursive:!0});let r=`${this.statePath}.tmp`;Xe.default.writeFileSync(r,JSON.stringify(c,null,2),"utf8"),Xe.default.renameSync(r,this.statePath)}catch(e){console.warn("[scheduler] \u4FDD\u5B58\u6301\u4E45\u5316\u8FD0\u884C\u72B6\u6001\u5F02\u5E38:",e.message)}}_scheduleSaveState(){this.statePath&&(this._stateSaveTimer||(this._stateSaveTimer=setTimeout(()=>{this._stateSaveTimer=null,this.flushState()},200),this._stateSaveTimer.unref&&this._stateSaveTimer.unref()))}_extractAllExpireBuckets(e=[],t=Date.now()){if(!Array.isArray(e)||e.length===0)return null;let s=[];for(let a of e){let o=Number(a?.remain||0),i=Number(a?.expireAtMs||0);o>0&&i>t-6e4&&s.push({remain:o,expireAtMs:i})}return s.length===0?null:(s.sort((a,o)=>a.expireAtMs-o.expireAtMs),s)}_extractExpiringBuckets(e=[],t=168,s=Date.now()){if(!Array.isArray(e)||e.length===0)return null;let a=s+(t>0?t:168)*3600*1e3,o=[];for(let i of e){let l=Number(i?.remain||0),c=Number(i?.expireAtMs||0);l>0&&c>s-6e4&&c<=a&&o.push({remain:l,expireAtMs:c})}return o.length===0?null:(o.sort((i,l)=>i.expireAtMs-l.expireAtMs),o)}_getActiveCreditInfo(e,t=Date.now()){let s=this.accountCredits.get(e);if(!s)return null;if(Array.isArray(s.allExpireBuckets)&&s.allExpireBuckets.length>0){let a=s.allExpireBuckets.filter(o=>o.remain>0&&o.expireAtMs>t);a.length!==s.allExpireBuckets.length&&(s.allExpireBuckets=a,s.nextExpireAt=s.remain>0&&a[0]?a[0].expireAtMs:0)}else s.nextExpireAt>0&&s.nextExpireAt<=t&&(s.nextExpireAt=0);if(Array.isArray(s.expiringBuckets)&&s.expiringBuckets.length>0){let a=s.expiringBuckets.filter(o=>o.remain>0&&o.expireAtMs>t);if(a.length!==s.expiringBuckets.length){let o=a.reduce((i,l)=>i+l.remain,0);s.expiringBuckets=a,s.expiringRemain=Math.round(Math.min(s.remain,o)*100)/100,s.earliestExpireAt=s.expiringRemain>0&&a[0]?a[0].expireAtMs:0}}else s.earliestExpireAt>0&&s.earliestExpireAt<=t&&(s.expiringRemain=0,s.earliestExpireAt=0);return s}updateAccountCredits(e,t=0,s=0,a=0,o=null,i=0,l=null){if(!e)return;let c=Math.max(0,Number(t||0)),r=Math.max(0,Math.min(c,Number(s||0))),d=r>0?Number(a||0):0,u=c>0?Number(i||d||0):0,p={remain:c,expiringRemain:r,earliestExpireAt:d,nextExpireAt:u,updatedAt:Date.now()};Array.isArray(o)&&o.length>0&&r>0&&(p.expiringBuckets=o.filter(h=>Number(h.remain)>0&&Number(h.expireAtMs)>0).map(h=>({remain:Number(h.remain),expireAtMs:Number(h.expireAtMs)})).sort((h,w)=>h.expireAtMs-w.expireAtMs)),Array.isArray(l)&&l.length>0&&c>0&&(p.allExpireBuckets=l.filter(h=>Number(h.remain)>0&&Number(h.expireAtMs)>0).map(h=>({remain:Number(h.remain),expireAtMs:Number(h.expireAtMs)})).sort((h,w)=>h.expireAtMs-w.expireAtMs),!p.nextExpireAt&&p.allExpireBuckets[0]&&(p.nextExpireAt=p.allExpireBuckets[0].expireAtMs)),this.accountCredits.set(e,p),this._scheduleSaveState()}_deductFromBucketsFIFO(e,t){let s=t,a=[];for(let o of e){let i=Number(o.remain||0);if(!(i<=0))if(s>0){let l=Math.min(i,s);s-=l;let c=Math.round((i-l)*100)/100;c>0&&a.push({remain:c,expireAtMs:Number(o.expireAtMs||0)})}else a.push({remain:i,expireAtMs:Number(o.expireAtMs||0)})}return a}deductAccountCredits(e,t=0){if(!e||!(t>0))return;let s=this.accountCredits.get(e);if(!s)return;let a=Number(t),o=Math.max(0,Number(s.remain||0)-a),i=Math.max(0,Math.min(o,Number(s.expiringRemain||0)-a)),l=i>0?Number(s.earliestExpireAt||0):0,c=s.expiringBuckets,r=o>0?Number(s.nextExpireAt||0):0,d=s.allExpireBuckets;Array.isArray(s.expiringBuckets)&&s.expiringBuckets.length>0&&(c=this._deductFromBucketsFIFO(s.expiringBuckets,a),i=Math.min(o,c.reduce((p,h)=>p+h.remain,0)),l=i>0&&c[0]?c[0].expireAtMs:0),Array.isArray(s.allExpireBuckets)&&s.allExpireBuckets.length>0?(d=o>0?this._deductFromBucketsFIFO(s.allExpireBuckets,a):[],r=o>0&&d[0]?d[0].expireAtMs:0):s.expiringRemain>0&&i<=0&&(!s.earliestExpireAt||Number(s.nextExpireAt||0)===Number(s.earliestExpireAt||0))&&(r=0);let u={remain:Math.round(o*100)/100,expiringRemain:Math.round(i*100)/100,earliestExpireAt:l,nextExpireAt:r>0?r:l,updatedAt:Date.now()};Array.isArray(c)&&(u.expiringBuckets=c),Array.isArray(d)&&(u.allExpireBuckets=d),this.accountCredits.set(e,u),this._scheduleSaveState()}beginInFlight(e,t){e&&this.inFlightRequests.set(e,{id:e,...t,startedAt:Date.now()})}endInFlight(e){e&&this.inFlightRequests.delete(e)}getInFlightRequests(){let e=Date.now();return[...this.inFlightRequests.values()].map(t=>({...t,elapsedMs:e-(t.startedAt||e)}))}_getLimits(){let e=this.configStore?this.configStore.getAll():null;return{maxInFlightCN:e?.maxInFlightCN||this.maxInFlightCN,maxInFlightGlobal:e?.maxInFlightGlobal||this.maxInFlightGlobal,queueTimeoutMs:e?.queueTimeoutMs??this.queueTimeoutMs}}getLimitForAccount(e){let{maxInFlightCN:t,maxInFlightGlobal:s}=this._getLimits();return e?.auth?.realm==="global"?s:t}_pruneStaleLeases(e,t=Date.now()){let s=this._activeLeases.get(e);if(!s||s.size===0){this.inFlight.has(e)&&(!s||s.size===0)&&s&&(this._activeLeases.delete(e),this.inFlight.delete(e));return}let a=!1;for(let o of s)t-o.acquiredAt>Eo&&(s.delete(o),a=!0);a&&(s.size===0?(this._activeLeases.delete(e),this.inFlight.delete(e)):this.inFlight.set(e,s.size))}getInFlight(e){return this._pruneStaleLeases(e),this.inFlight.get(e)||0}isCoolingDown(e,t=""){let s=Date.now(),a=this.circuitBreakers.get(e);if(a&&s<a.cooldownUntil)return!0;if(t){let o=fe(t),i=this.modelBreakers.get(`${e}::${o}`);if(i&&s<i.cooldownUntil)return!0}return!1}isAccountUnavailable(e){return e?typeof this.store?.isAccountUnavailable=="function"?this.store.isAccountUnavailable(e):!!(e.disabled||e.manualDisabled):!0}tripRouteModel(e,t=6e4){e&&this.routeModelBreakers.set(String(e),Date.now()+t)}isRouteModelCooling(e){if(!e)return!1;let t=this.routeModelBreakers.get(String(e))||0;return Date.now()<t?!0:(t>0&&this.routeModelBreakers.delete(String(e)),!1)}acquireLease(e){if(this.isAccountUnavailable(e))return null;let t=e.account?.uid;if(!t)return null;let s=Date.now();this._pruneStaleLeases(t,s);let a=this.inFlight.get(t)||0,o=this.getLimitForAccount(e);if(a>=o)return null;let i=this._activeLeases.get(t);i||(i=new Set,this._activeLeases.set(t,i));let l={id:++this._leaseSeq,uid:t,acquiredAt:s,released:!1};return i.add(l),this.inFlight.set(t,a+1),this.lastUsedAt.set(t,s),this._pickSeq+=1,this.usedSeq.set(t,this._pickSeq),l}acquire(e){return!!this.acquireLease(e)}release(e,t=null){if(t&&typeof t=="object"){if(t.released)return;t.released=!0;let i=t.uid||e?.account?.uid;if(!i)return;let l=this._activeLeases.get(i);l&&(l.delete(t),l.size===0&&this._activeLeases.delete(i));let c=this.inFlight.get(i)||0;c<=1?this.inFlight.delete(i):this.inFlight.set(i,c-1),this._notifyWaiters();return}if(!e)return;let s=e.account?.uid;if(!s)return;let a=this._activeLeases.get(s);if(a&&a.size>0){let i=a.values().next().value;i&&(i.released=!0,a.delete(i)),a.size===0&&this._activeLeases.delete(s)}let o=this.inFlight.get(s)||0;o<=1?this.inFlight.delete(s):this.inFlight.set(s,o-1),this._notifyWaiters()}_notifyWaiters(){if(this.waiters.length===0)return;let e=this.waiters.splice(0,this.waiters.length);for(let t of e)clearTimeout(t.timer),t.resolve(!0)}acquireWithQueue(e,t=5e3,s=!1){let a=(l,c)=>s?{acc:l,lease:c}:l,o=e();for(let l of o){let c=this.acquireLease(l);if(c)return Promise.resolve(a(l,c))}if(!t||t<=0||o.length===0)return Promise.resolve(null);let i=Date.now()+t;return new Promise(l=>{let c=()=>{let r=e();for(let p of r){let h=this.acquireLease(p);if(h){l(a(p,h));return}}let d=i-Date.now();if(d<=0||r.length===0){l(null);return}let u={resolve:()=>c(),timer:setTimeout(()=>{let p=this.waiters.indexOf(u);p!==-1&&this.waiters.splice(p,1),l(null)},d)};u.timer.unref&&u.timer.unref(),this.waiters.push(u)};c()})}_getOrCreateStats(e){let t=this.accountStats.get(e);return t||(t={successCount:0,failCount:0,lastSuccessAt:null,lastErrorAt:null,lastErrorMsg:"",lastModel:""},this.accountStats.set(e,t)),t}recordSuccess(e,t=""){let s=e?.account?.uid;if(!s)return;let a=this.circuitBreakers.delete(s),o=t?this.modelBreakers.delete(`${s}::${fe(t)}`):!1;this.consecutiveFails.delete(s);let i=this._getOrCreateStats(s);i.successCount+=1,i.lastSuccessAt=Date.now(),t&&(i.lastModel=fe(t)),(a||o)&&this._scheduleSaveState()}noteTransientFailure(e,t="transient",s=""){if(!e)return!1;let a=(this.consecutiveFails.get(e)||0)+1;if(this.consecutiveFails.set(e,a),a<$a)return console.warn(`[degrade] \u8D26\u53F7 ${e} \u77AC\u6001\u5F02\u5E38 (${a}/${$a}, ${t}): ${s}`),!1;let o=Date.now(),i=this.circuitBreakers.get(e);return i&&o<i.cooldownUntil?!1:(this.consecutiveFails.delete(e),this.circuitBreakers.set(e,{failures:a,cooldownUntil:o+ks,kind:t||"degraded",reason:`\u8FDE\u7EED ${a} \u6B21\u77AC\u6001\u5F02\u5E38\u964D\u7EA7 ${ks/1e3}s: ${s}`}),this._scheduleSaveState(),console.warn(`[degrade] \u8D26\u53F7 ${e} \u8FDE\u7EED ${a} \u6B21\u5F02\u5E38\uFF0C\u89E6\u53D1\u56FA\u5B9A ${ks/1e3}s \u4E34\u65F6\u964D\u7EA7: ${s}`),!0)}recordFailure(e,t,s="",a=""){let o=e?.account?.uid;if(!o)return;let i=fe(a),l=this._getOrCreateStats(o);if(l.failCount+=1,l.lastErrorAt=Date.now(),l.lastErrorMsg=s,i&&(l.lastModel=i),t===P.CONTENT_BLOCKED||t===P.BAD_PARAMS||t===P.PROMPT_TOO_LONG||t===P.IMAGE_INVALID)return;if(i&&t===P.MODEL_BLOCKED){let p=`${o}::${i}`,w=(this.modelBreakers.get(p)||{failures:0,cooldownUntil:0,kind:"",reason:""}).failures+1,y=Math.min(_o,vo*Math.pow(2,Math.min(w-1,2)));this.modelBreakers.set(p,{failures:w,cooldownUntil:Date.now()+y,kind:t,reason:`11102 ${s}`}),this._scheduleSaveState(),console.warn(`[scheduler] \u8D26\u53F7 ${o} \u6A21\u578B [${i}] 11102 \u540E\u7AEF\u4E0D\u652F\u6301\uFF0C\u8D1F\u7F13\u5B58 ${Math.round(y/36e5)}h`);return}if(i&&(t===P.NOT_FOUND||t===P.SOFT_RATE||t===P.SERVER)){let p=`${o}::${i}`,h=this.modelBreakers.get(p)||{failures:0,cooldownUntil:0,kind:"",reason:""};h.failures+=1,h.kind=t,h.reason=s;let w=45e3;t===P.NOT_FOUND?w=900*1e3:t===P.SOFT_RATE?w=Math.min(3e4*Math.pow(2,h.failures-1),600*1e3):t===P.SERVER&&(w=Math.min(3e4*h.failures,18e4)),h.cooldownUntil=Date.now()+w,this.modelBreakers.set(p,h),this._scheduleSaveState(),console.warn(`[scheduler] \u8D26\u53F7 ${o} \u6A21\u578B [${i}] \u89E6\u53D1\u6A21\u578B\u7EA7\u8F6F\u7194\u65AD (${t}), \u51B7\u5374 ${Math.round(w/1e3)}s: ${s}`);return}if(!t||t===P.CLIENT||t==="unknown"||t==="network"){this.noteTransientFailure(o,t||"transient",s);return}this.consecutiveFails.delete(o);let c=this.circuitBreakers.get(o)||{failures:0,cooldownUntil:0,kind:"",reason:""};c.failures+=1,c.kind=t,c.reason=s;let r=6e4,d=this.store.get(o),u=d?.account?.nickname||o;switch(t){case P.SOFT_RATE:r=Math.min(3e4*Math.pow(2,c.failures-1),6e5);break;case P.HARD_CREDIT:r=18e5,this._scheduleCreditCompensationRecovery(d);break;case P.SESSION_DEAD:r=72e5,this.alertManager?.notifyAuthFailed(o,u,s),c.failures>=3&&typeof this.store.setAutoDisabled=="function"&&(this.store.setAutoDisabled(o,!0,`\u51ED\u8BC1\u5931\u6548(401/12153): ${String(s).slice(0,80)}`),this.alertManager?.notifyBan(o,u,"\u8FDE\u7EED 401/12153 \u4F1A\u8BDD\u5931\u6548\u81EA\u52A8\u7981\u7528"));break;case P.ACCOUNT_FAULT:r=432e5,typeof this.store.setAutoDisabled=="function"&&this.store.setAutoDisabled(o,!0,`\u8D26\u53F7\u5F02\u5E38(11140): ${String(s).slice(0,80)}`),this.alertManager?.notifyBan(o,u,s);break;case P.WAF_BLOCK:r=18e4,this.wafIPGate.noteWaf(o);break;default:r=45e3}c.cooldownUntil=Date.now()+r,this.circuitBreakers.set(o,c),this._scheduleSaveState(),console.warn(`[scheduler] \u8D26\u53F7 ${o} \u89E6\u53D1\u8D26\u53F7\u7EA7\u7194\u65AD\u4FDD\u62A4 (${t}), \u51B7\u5374\u65F6\u957F ${Math.round(r/1e3)}s: ${s}`)}cooldownFreeQuotaModel(e,t=0,s="",a=""){let o=fe(s);if(!e||!o)return;let i=Date.now(),l=i+24*3600*1e3,c=t&&t>i?t:ys(i);c>l&&(c=l),this.modelBreakers.set(`${e}::${o}`,{failures:1,cooldownUntil:c,resetAt:c,kind:P.SOFT_RATE,reason:a||"free_quota_exhausted"}),this._scheduleSaveState(),console.warn(`[free-guard] \u8D26\u53F7 ${e} \u514D\u8D39\u6A21\u578B [${o}] \u989D\u5EA6\u8017\u5C3D\uFF0C\u6A21\u578B\u7EA7\u9501\u5B9A\u81F3 ${new Date(c).toISOString()}`)}reenableIfCredits(e,t=0){if(!e||Number(t||0)<=0)return!1;let s=this.store.get(e);if(!s||s.manualDisabled)return!1;let a=!1;s.disabled&&/credit|余额|11111|11112|402|quota/i.test(s.disabledReason||"")&&typeof this.store.reviveAccount=="function"&&(this.store.reviveAccount(e),a=!0);let o=this.circuitBreakers.get(e);return o&&(o.kind===P.HARD_CREDIT||/credit|余额|11111|11112|quota/i.test(o.reason||""))&&(this.circuitBreakers.delete(e),a=!0),a&&(this._scheduleSaveState(),console.log(`[scheduler] \u8D26\u53F7 ${e} \u68C0\u6D4B\u5230\u53EF\u7528\u4F59\u989D (${t})\uFF0C\u5DF2\u81EA\u52A8\u89E3\u9664\u79EF\u5206\u51B7\u5374`)),a}clearCooldown(e){if(!e)return!1;let t=this.circuitBreakers.delete(e);this.consecutiveFails.delete(e);let s=`${e}::`;for(let a of this.modelBreakers.keys())a.startsWith(s)&&(this.modelBreakers.delete(a),t=!0);return t&&this._scheduleSaveState(),t}clearAllCooldowns(){let e=this.circuitBreakers.size+this.modelBreakers.size+this.routeModelBreakers.size;return this.circuitBreakers.clear(),this.modelBreakers.clear(),this.routeModelBreakers.clear(),this.consecutiveFails.clear(),e>0&&this._scheduleSaveState(),e}getCountsDetailed(e=null){let t=Date.now(),s=this.store.getAll().filter(d=>!e||(d.auth?.realm||"cn")===e),a=0,o=0,i=0,l=0,c=0,r=0;for(let d of s){if(a++,d.manualDisabled&&c++,d.disabled||d.manualDisabled){l++;continue}let u=this.circuitBreakers.get(d.account.uid);if(u&&t<u.cooldownUntil){i++;continue}if(this.getInFlight(d.account.uid)>=this.getLimitForAccount(d)){r++;continue}o++}return{total:a,healthy:o,cooling:i,disabled:l,manualDisabled:c,inFlightFull:r}}getPoolDiagnostics(e="",t=null){let s=Date.now(),a=this.store.getAll().filter(d=>!t||(d.auth?.realm||"cn")===t),o=0,i=0,l=0,c=0;for(let d of a){if(this.isAccountUnavailable(d)){l++;continue}let u=d.account.uid,p=this.circuitBreakers.get(u),h=e?this.modelBreakers.get(`${u}::${fe(e)}`):null,w=Math.max(p&&s<p.cooldownUntil?p.cooldownUntil:0,h&&s<h.cooldownUntil?h.cooldownUntil:0);if(w>0){i++,(!o||w<o)&&(o=w);continue}this.getInFlight(u)>=this.getLimitForAccount(d)&&c++}let r=a.length>0&&i>0&&i+l>=a.length;return{total:a.length,disabled:l,rateLimited:i,inFlightFull:c,isRateLimited:r,earliestResetAt:o,retryAfterSec:o>s?Math.ceil((o-s)/1e3):0,summary:`total=${a.length} disabled=${l} cooling=${i} busy=${c}`}}getAccountDiagnostics(e){let t=this.store.get(e),s=Date.now(),a=this.circuitBreakers.get(e),o=!!(a&&s<a.cooldownUntil),i=[],l=`${e}::`;for(let[c,r]of this.modelBreakers.entries())c.startsWith(l)&&s<r.cooldownUntil&&i.push({model:c.slice(l.length),kind:r.kind,reason:r.reason,cooldownUntil:r.cooldownUntil,remainingSec:Math.ceil((r.cooldownUntil-s)/1e3)});return{uid:e,disabled:!!t?.disabled,disabledReason:t?.disabledReason||"",manualDisabled:!!t?.manualDisabled,manualDisabledReason:t?.manualDisabledReason||"",inFlight:this.getInFlight(e),limit:t?this.getLimitForAccount(t):this.maxInFlightCN,coolingDown:o,cooldownUntil:o?a.cooldownUntil:0,cooldownRemainingSec:o?Math.ceil((a.cooldownUntil-s)/1e3):0,kind:o?a.kind:"",reason:o?a.reason:"",failures:a?.failures||0,modelCooldowns:i,stats:{...this._getOrCreateStats(e)}}}_getStickyUid(e,t){if(!e)return null;let s=`${e}::${t||""}`,a=this.stickyMap.get(s);return a?Date.now()>a.expiresAt?(this.stickyMap.delete(s),null):a.uid:null}_setStickyUid(e,t,s){if(!(!e||!s)){if(this.stickyMap.size>2e3){let a=Date.now();for(let[o,i]of this.stickyMap.entries())a>i.expiresAt&&this.stickyMap.delete(o);this.stickyMap.size>2e3&&this.stickyMap.clear()}this.stickyMap.set(`${e}::${t||""}`,{uid:s,expiresAt:Date.now()+go})}}pickCandidates(e=null,t={}){let s=this.store.getAll().filter(g=>!this.isAccountUnavailable(g));if(t.strictRealm&&e&&(s=s.filter(g=>(g.auth?.realm==="global"?"global":"cn")===e)),s.length===0)return[];let a=Date.now(),o=fe(t.bareModel||""),i=this._getStickyUid(t.sessionKey,o),l=!!t.isFree,c=t.freeRealms instanceof Set?t.freeRealms:Array.isArray(t.freeRealms)?new Set(t.freeRealms):null,r=this.configStore?this.configStore.getAll():{},d=Number(r.idleWeightPerHour??So),u=Number(r.idleWeightMax??Co),p=Number(r.costExploreIntervalMs??Ao),h=0,w=2,y=!1,v=!1,C=!1,A=0;for(let g of s){let m=g.account.uid,f=g.auth?.realm==="global"?"global":"cn",b=this._getActiveCreditInfo(m,a);b&&b.remain>h&&(h=b.remain);let k=this.circuitBreakers.get(m),T=o?this.modelBreakers.get(`${m}::${o}`):null,x=k&&a<k.cooldownUntil||T&&a<T.cooldownUntil,S=this.getInFlight(m)>=this.getLimitForAccount(g);if(!x&&!S&&(!e||e===f)){if(c&&c.has(f)&&(v=!0),o){let{tier:E}=this.getModelCostTier(m,o,a);E<w&&(w=E),E===1&&(y=!0)}if(b&&b.remain>0){let E=Number(b.earliestExpireAt>0?b.earliestExpireAt:b.nextExpireAt||0);(b.expiringRemain>0||E>0)&&(C=!0,E>0&&(!A||E<A)&&(A=E))}}}let L=!1;if(p>0&&!l&&!v&&o&&w===0&&y){let g=`${e||""}::${o}`,m=this.exploreLast.get(g)||0;m?a-m>=p&&(this.exploreLast.set(g,a),L=!0):this.exploreLast.set(g,a)}let I=!l&&!v&&C&&(w>0||!o);i&&I&&!this.hasMoreUrgentExpiring(i,"",e)||i&&I&&(i=null);let R=3600*1e3,M=s.map(g=>{let m=g.account.uid,b=g.auth?.realm==="global"?"global":"cn",k=this.getInFlight(m),T=this.getLimitForAccount(g),x=0,S=this.circuitBreakers.get(m);if(S&&a<S.cooldownUntil&&(x+=1e6),o){let G=this.modelBreakers.get(`${m}::${o}`);G&&a<G.cooldownUntil&&(x+=8e5)}k>=T&&(x+=5e5),x+=k*1e3,e&&e!==b&&(x+=1e5);let{tier:E,costPer1k:B}=o?this.getModelCostTier(m,o,a):{tier:1,costPer1k:0};o&&(L&&E===1?x-=25e4:E===0?x-=2e5:E===1&&c&&c.has(b)?x-=15e4:E===2&&(x+=12e4+Math.min(5e4,B*100)));let D=this._getActiveCreditInfo(m,a),N=Number(D?D.earliestExpireAt>0?D.earliestExpireAt:D.nextExpireAt||0:0),Q=!!(D&&D.remain>0&&(D.expiringRemain>0||N>0)),U=!1;if(I&&Q&&(!e||e===b)){if(x-=5e4,A>0){if(N>0&&N<=A+R)x-=2e4,U=!0;else if(N>0){let Y=Math.max(0,(N-A)/36e5);x-=Math.max(500,15e3-Y*5)}}else U=!0;let G=D.expiringRemain>0?D.expiringRemain:D.remain,se=Math.min(1,G/D.remain);x-=se*500}if(!l&&!(c&&c.has(b))&&E>0&&D&&D.remain<=0&&(x+=3e4),i&&m===i&&(!I||U)&&(x-=500),D&&D.remain>0&&h>0&&(x-=D.remain/h*120),u>0&&d>0){let G=this.lastUsedAt.get(m)||0,se=G<=0?u:Math.min(u,Math.max(0,(a-G)/36e5)*d);x-=se*20}let K=this.lastUsedAt.get(m)||0;return K>0&&a-K<To&&(x+=120),m===this.store.activeUid&&(x-=10),{account:g,score:x,seq:this.usedSeq.get(m)||0}});return M.sort((g,m)=>g.score!==m.score?g.score-m.score:g.seq-m.seq),M.map(g=>g.account)}async executeWithFailover(e,t,s={}){let a=String(e||""),o=a.startsWith("global:")?"global":a.startsWith("cn:")?"cn":null,i=fe(a),{queueTimeoutMs:l}=this._getLimits(),c=s.queueTimeoutMs??l;if(this.store.getAll().filter(I=>!this.isAccountUnavailable(I)).length===0)throw new Error("\u5F53\u524D\u65E0\u53EF\u7528\u542F\u7528\u8D26\u53F7\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u6DFB\u52A0\u6216\u542F\u7528\u81F3\u5C11\u4E00\u4E2A WorkBuddy / CodeBuddy \u8D26\u53F7");if(this.wafIPGate.active()){let I=new Error("waf ip-level block: upstream firewall is blocking the gateway IP, rotation stopped");throw I.status=403,I.kind=P.WAF_BLOCK,I.code="waf_ip_blocked",I}let d=!!(s.strictRealm||o&&s.isFree||o&&s.hasBackupCandidate||o==="global"&&i.endsWith("-sg")),u={sessionKey:s.sessionKey,bareModel:i,isFree:!!s.isFree,freeRealms:s.freeRealms,strictRealm:d},p=this.pickCandidates(o,u);if(d&&o&&p.length===0){let I=o==="global"?"\u56FD\u9645\u7248 (Global)":"\u56FD\u5185\u7248 (CN)",R=this.store.getAll().filter(m=>(m.auth?.realm==="global"?"global":"cn")===o);if(R.length===0){let m=new Error(`\u5F53\u524D\u672A\u7ED1\u5B9A\u4EFB\u4F55${I}\u8D26\u53F7\uFF0C\u65E0\u6CD5\u8C03\u7528 ${a}\uFF0C\u8BF7\u5148\u6388\u6743\u6216\u5BFC\u5165${I}\u8D26\u53F7`);throw m.status=503,m}let M=R.map(m=>m.manualDisabledReason||m.disabledReason||"\u5DF2\u505C\u7528").filter(Boolean).slice(0,2).join("; "),g=new Error(`\u5F53\u524D${I}\u8D26\u53F7\u5747\u5904\u4E8E\u505C\u7528\u72B6\u6001 (${M||"disabled"})\uFF0C\u8BF7\u5728\u63A7\u5236\u53F0\u542F\u7528/\u590D\u6D3B\u6216\u91CD\u65B0\u6388\u6743`);throw g.status=503,g}let h=o;if(!o&&!d&&Array.isArray(s.freeRealms)&&s.freeRealms.length>0){let I=new Set(s.freeRealms),R=p.filter(M=>I.has(M.auth?.realm==="global"?"global":"cn")&&!this.isCoolingDown(M.account.uid,i));R.length>0&&(p=R,s.freeRealms.length===1&&(h=s.freeRealms[0],u.strictRealm=!0))}if(s.isFree||s.hasBackupCandidate){let I=p.filter(R=>!this.isCoolingDown(R.account.uid,i));if(I.length>0)p=I;else if(s.hasBackupCandidate||p.every(R=>this.isCoolingDown(R.account.uid,i))){let R=this.getPoolDiagnostics(i,d?o:null),M=new Error(R.summary?`model ${i||a} cooling down (${R.summary})`:"all accounts cooling down");throw M.status=R.isRateLimited?429:503,M.kind=P.SOFT_RATE,M}}let w=null,y=new Set,v=async(I,R=null)=>{y.add(I.account.uid);try{let M=await t(I);if(M&&M.ok===!1){this.recordFailure(I,M.kind,M.message,i),this.release(I,R);let g=new Error(M.message);if(g.status=M.status,g.kind=M.kind,g.nonRetryable=M.kind===P.CONTENT_BLOCKED||M.kind===P.BAD_PARAMS||M.kind===P.PROMPT_TOO_LONG||M.kind===P.IMAGE_INVALID,g.nonRetryable)throw g;if(M.kind===P.WAF_BLOCK&&this.wafIPGate.active())throw g.code="waf_ip_blocked",g;if(M.kind===P.SOFT_RATE||M.kind===P.HARD_CREDIT||M.kind===P.SESSION_DEAD||M.kind===P.NOT_FOUND||M.kind===P.MODEL_BLOCKED||M.kind===P.ACCOUNT_FAULT||M.kind===P.WAF_BLOCK||M.kind===P.SERVER)return w=g,console.log(`[scheduler] \u8D26\u53F7 ${I.account.uid} [${i||a}] \u9047 ${M.kind}\uFF0C\u81EA\u52A8\u5207\u6362\u4E0B\u4E00\u4E2A\u8D26\u53F7...`),null;throw g}return M?.degradedTriggered&&this.degradeGate.trigger(),this.recordSuccess(I,i),s.sessionKey&&this._setStickyUid(s.sessionKey,i,I.account.uid),{...M,account:I,release:()=>this.release(I,R)}}catch(M){if(M.nonRetryable)throw this.release(I,R),M;let g=M.kind||P.CLIENT;if(this.recordFailure(I,g,M.message,i),this.release(I,R),w=M,M.code==="waf_ip_blocked")throw M;return console.warn(`[scheduler] \u8D26\u53F7 ${I.account.uid} \u8C03\u7528\u5F02\u5E38 (${g})\uFF0C\u5C1D\u8BD5\u5BB9\u707E\u8F6E\u6362:`,M.message),null}};for(let I of p){if(this.wafIPGate.active())break;let R=this.acquireLease(I);if(!R)continue;let M=await v(I,R);if(M)return M}let C=p.some(I=>!this.isCoolingDown(I.account.uid,i));if(y.size===0&&c>0&&C){let I=await this.acquireWithQueue(()=>this.pickCandidates(h,u).filter(R=>!this.isCoolingDown(R.account.uid,i)),c,!0);if(I){let R=I.acc||I,M=I.lease||null,g=await v(R,M);if(g)return g}}let A=this.getPoolDiagnostics(i,d?o:null);if(A.isRateLimited){this.alertManager?.notifyAllCooling(o||"all",i||a);let I="";for(let f of p){let b=f.account.uid,k=this.circuitBreakers.get(b),T=i?this.modelBreakers.get(`${b}::${i}`):null,x=k?.reason||T?.reason||"";if(x){I=String(x).slice(0,120);break}}let R=o==="global"?"\u56FD\u9645\u7248 (Global) ":o==="cn"?"\u56FD\u5185\u7248 (CN) ":"",M=A.retryAfterSec>0?`\uFF0C\u9884\u8BA1 ${A.retryAfterSec}s \u540E\u6062\u590D`:"",g=I?` [\u6700\u8FD1\u539F\u56E0: ${I}]`:"",m=w||new Error(`${R}\u8D26\u53F7\u5747\u5904\u4E8E\u51B7\u5374\u4FDD\u62A4\u671F${M}${g}`);throw(!m.status||m.status>=500)&&(m.status=429),A.retryAfterSec>0&&(m.retryAfterSec=A.retryAfterSec),m}let L=o==="global"?"\u56FD\u9645\u7248 (Global) ":o==="cn"?"\u56FD\u5185\u7248 (CN) ":"";throw w||new Error(`${L}\u53EF\u7528\u8D26\u53F7\u5747\u5E76\u53D1\u5360\u6EE1\u6216\u5904\u4E8E\u51B7\u5374\u4FDD\u62A4\u671F (${A.summary})\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5`)}async syncAllCredits(){if(!this.client||typeof this.client.fetchBalance!="function")return{total:0,synced:0,failed:0};let e=this.store.getAll().filter(a=>!a.disabled&&a.auth?.accessToken),t=0,s=0;for(let a of e){let o=a.account?.uid;if(o){try{let i=await this.client.fetchBalance(a),l=Number(this.configStore?.get?.("expiringSoonHours")||168),c=this._extractExpiringBuckets(i.packages,l),r=this._extractAllExpireBuckets(i.packages);this.updateAccountCredits(o,i.remain,i.expiringRemain,i.earliestExpireAt,c,i.nextExpireAt,r),a.balance=i,this.reenableIfCredits(o,i.remain),t++}catch{s++}await new Promise(i=>setTimeout(i,200))}}return this.store?.save?.(),{total:e.length,synced:t,failed:s}}_scheduleCreditCompensationRecovery(e){let t=e?.account?.uid;if(!t||!this.client||typeof this.client.fetchBalance!="function"||this.store?.skipDiscovery||(this.configStore?this.configStore.getAll():{}).autoCheckin===!1)return;let a=Date.now(),o=this._compRecoveryAt.get(t)||0;a-o<Io||(this._compRecoveryAt.set(t,a),Promise.resolve().then(()=>this.recoverCreditWithCompensation(e)).catch(()=>{}))}async recoverCreditWithCompensation(e){let t=e?.account?.uid;if(!t||!e.auth?.accessToken)return{recovered:!1,remain:0};if(e.auth?.realm==="global")try{await xe(e,this.client)}catch{}else{try{await le(e)}catch{}try{await Me(e)}catch{}try{await Re(e)}catch{}}try{let s=await this.client.fetchBalance(e),a=Number(this.configStore?.get?.("expiringSoonHours")||168),o=this._extractExpiringBuckets(s.packages,a),i=this._extractAllExpireBuckets(s.packages);return this.updateAccountCredits(t,s.remain,s.expiringRemain,s.earliestExpireAt,o,s.nextExpireAt,i),e.balance=s,this.store?.save?.(),{recovered:!!(this.reenableIfCredits(t,s.remain)||s.remain>0),remain:s.remain}}catch{return{recovered:!1,remain:0}}}async runDailyWelfareCatchup(e=!1){let{date:t}=Ha();return!e&&this._welfareCatchupDate===t?{skipped:!0,date:t}:(this._welfareCatchupDate=t,this._scheduleSaveState(),this.runAllWelfare())}async refreshAllTokens(e=!1){if(!this.client)return{total:0,refreshed:0,skipped:0,failed:0,results:[]};let t=this.store.getAll(),s=Date.now(),a=0,o=0,i=0,l=[];for(let c of t){let r=c.account?.uid;if(!c.auth?.refreshToken){o++,l.push({uid:r,status:"skipped",reason:"no_refresh_token"});continue}let d=c.auth?.expiresAt||0;if(e&&d>0&&d-s>ko){o++,l.push({uid:r,status:"skipped",reason:"still_fresh"});continue}try{await this.client.refreshToken(c),this.store.upsert(c);let u=this.circuitBreakers.get(r);u&&u.kind===P.SESSION_DEAD&&this.circuitBreakers.delete(r),a++,l.push({uid:r,status:"refreshed"})}catch(u){i++,l.push({uid:r,status:"failed",error:u.message})}await new Promise(u=>setTimeout(u,300))}return{total:t.length,refreshed:a,skipped:o,failed:i,results:l}}async refreshKeepalive(){return this.refreshAllTokens(!0)}async runAllTravel(){let e=this.store.getAll().filter(s=>!s.disabled&&s.auth?.realm!=="global"),t=[];for(let s of e){try{let a=await Ke(s);t.push({uid:s.account.uid,nickname:s.account.nickname,...a})}catch(a){t.push({uid:s.account.uid,nickname:s.account.nickname,status:"error",error:a.message})}await new Promise(a=>setTimeout(a,800))}return await this.syncAllCredits().catch(()=>{}),t}recordCheckinResult(e,t){if(!e||!t)return;let s=new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10),a=!!(t.ok||t.status==="OK"||t.status==="SUCCESS"||t.status==="ALREADY");this.checkinRecords.set(e,{date:s,ok:a,status:t.status||(a?"SUCCESS":"FAIL"),message:t.message||t.error||"",updatedAt:Date.now()}),this._scheduleSaveState()}recordCheckinRun(e,t=[]){let s=new Date(Date.now()+288e5).toISOString().slice(0,10),a=0,o=0,i=0,l=0,c=[];for(let r of t){let d=String(r.status||"").toUpperCase();d==="ALREADY"?o++:d==="SKIPPED"?l++:r.ok||d==="OK"||d==="SUCCESS"?a++:i++,c.push({uid:r.uid,nickname:r.nickname||"",status:r.status||(r.ok?"OK":"FAIL"),message:r.message||r.error||""})}this.checkinHistory.push({dateCST:s,at:Date.now(),trigger:e,total:t.length,ok:a,already:o,fail:i,skipped:l,details:c}),this.checkinHistory.length>60&&(this.checkinHistory=this.checkinHistory.slice(-60)),this._scheduleSaveState()}hasPendingCNCheckinToday(){let e=new Date(Date.now()+288e5).toISOString().slice(0,10),t=0;for(let s of this.store.getAll()){if(s.disabled||s.auth?.realm==="global"||!s.auth?.accessToken)continue;let a=this.checkinRecords.get(s.account.uid);a&&a.date===e&&a.ok||t++}return t}async runAllWelfare(){let e=this.store.getAll().filter(s=>!s.disabled),t=[];for(let s of e){try{let a=await Mt(s),o=a?.checkinStatus?{ok:a.checkinStatus==="OK"||a.checkinStatus==="ALREADY",status:a.checkinStatus,message:a.checkinMessage||""}:null;o&&this.recordCheckinResult(s.account.uid,o),t.push({uid:s.account.uid,nickname:s.account.nickname,ok:o?o.ok:!0,status:o?.status||"OK",...a})}catch(a){this.recordCheckinResult(s.account.uid,{ok:!1,status:"ERROR",message:a.message}),t.push({uid:s.account.uid,nickname:s.account.nickname,ok:!1,status:"error",error:a.message})}await new Promise(a=>setTimeout(a,1e3))}return this.recordCheckinRun("auto_welfare",t),await this.syncAllCredits().catch(()=>{}),t}async runAllSignin(e=!1,t="manual"){let s=new Date(Date.now()+288e5).toISOString().slice(0,10),a=this.store.getAll().filter(i=>!i.disabled),o=[];for(let i of a){if(i.auth?.realm==="global"){let l={uid:i.account.uid,nickname:i.account.nickname,ok:!0,status:"SKIPPED",message:"\u56FD\u9645\u7248\u65E0\u6BCF\u65E5\u7B7E\u5230\u6D3B\u52A8"};this.recordCheckinResult(i.account.uid,l),o.push(l);continue}if(e){let l=this.checkinRecords.get(i.account.uid);if(l&&l.date===s&&l.ok)continue}try{let l=await le(i);this.recordCheckinResult(i.account.uid,l),o.push({uid:i.account.uid,nickname:i.account.nickname,...l})}catch(l){let c={ok:!1,status:"ERROR",message:l.message};this.recordCheckinResult(i.account.uid,c),o.push({uid:i.account.uid,nickname:i.account.nickname,...c})}await new Promise(l=>setTimeout(l,500))}return(!e||o.length>0)&&this.recordCheckinRun(t,o),await this.syncAllCredits().catch(()=>{}),o}async runAllTasks(){let e=this.store.getAll().filter(s=>!s.disabled&&s.auth?.realm!=="global"),t=[];for(let s of e){try{let a=await De(s);t.push({uid:s.account.uid,nickname:s.account.nickname,ok:!0,result:a})}catch(a){t.push({uid:s.account.uid,nickname:s.account.nickname,ok:!1,error:a.message})}await new Promise(a=>setTimeout(a,800))}return t}async runAllSchool(e={}){let t=this.store.getAll().filter(a=>!a.disabled&&a.auth?.realm!=="global"),s=[];for(let a of t){try{let o=await Bt(a,e);s.push({uid:a.account.uid,nickname:a.account.nickname,...o})}catch(o){s.push({uid:a.account.uid,nickname:a.account.nickname,ok:!1,error:o.message})}await new Promise(o=>setTimeout(o,800))}return s}async runAllNightCat(e=new Date){if(!Je(e))return[];let t=this.store.getAll().filter(a=>!a.disabled&&a.auth?.realm!=="global"),s=[];for(let a of t){try{let o=await Ma(a);s.push({uid:a.account.uid,nickname:a.account.nickname,...o})}catch(o){s.push({uid:a.account.uid,nickname:a.account.nickname,ok:!1,error:o.message})}await new Promise(o=>setTimeout(o,500))}return s}async _runScheduledHourTick(){let e=this.configStore?this.configStore.getAll():{},t=e.schedule||{},{hour:s,slot:a}=Ha(),o=(i,l)=>{let c=`${i}:${a}`;if(!this._executedScheduleSlots.has(c)){if(this._executedScheduleSlots.add(c),this._executedScheduleSlots.size>200){let r=this._executedScheduleSlots.keys().next().value;this._executedScheduleSlots.delete(r)}Promise.resolve().then(l).catch(r=>console.warn(`[scheduler] \u5B9A\u65F6\u6392\u7A0B(${i})\u5F02\u5E38:`,r.message))}};t.checkinEnabled!==!1&&e.autoCheckin!==!1&&(t.checkinHours||[0,9,13,18,21]).includes(s)&&o("checkin",()=>this.runAllWelfare()),t.travelEnabled!==!1&&e.autoTravel!==!1&&(t.travelHours||[9,21]).includes(s)&&o("travel",()=>this.runAllTravel()),t.tasksEnabled!==!1&&e.autoTasks!==!1&&(t.tasksHours||[11]).includes(s)&&o("tasks",()=>this.runAllTasks()),t.schoolEnabled!==!1&&(t.schoolHours||[12]).includes(s)&&o("school",()=>this.runAllSchool()),t.catEnabled!==!1&&(t.catHours||[1]).includes(s)&&Je()&&o("nightcat",()=>this.runAllNightCat()),t.keepaliveEnabled!==!1&&e.autoRefreshToken!==!1&&(t.keepaliveHours||[22]).includes(s)&&o("keepalive",()=>this.refreshAllTokens(!1))}startAutoRoutines(e=7200*1e3){this.store?.startAuthDirWatch?.(5e3),this.scheduleTimer||(this.scheduleTimer=setInterval(()=>{this._runScheduledHourTick().catch(()=>{})},yo),this.scheduleTimer.unref&&this.scheduleTimer.unref()),this.autoTimer||(console.log(`[scheduler] \u542F\u52A8\u540E\u53F0\u81EA\u52A8\u5316\u6392\u7A0B\uFF1A\u5B9A\u65F6\u6574\u70B9\u4EFB\u52A1\u4E0E Token \u4FDD\u6D3B (\u515C\u5E95\u5DE1\u68C0 ${Math.round(e/6e4)} \u5206\u949F)`),this.autoTimer=setInterval(async()=>{let t=this.configStore?this.configStore.getAll():{};try{t.autoCheckin!==!1?await this.runAllWelfare():t.autoTravel!==!1&&await this.runAllTravel()}catch(s){console.warn("[scheduler] \u81EA\u52A8\u798F\u5229/\u65C5\u884C\u5DE1\u68C0\u5F02\u5E38:",s.message)}},e),this.autoTimer.unref&&this.autoTimer.unref()),this.creditSyncTimer||(this.creditSyncTimer=setInterval(()=>{this.syncAllCredits().catch(()=>{})},1800*1e3),this.creditSyncTimer.unref&&this.creditSyncTimer.unref()),this.checkinRetryTimer||(this.checkinRetryTimer=setInterval(async()=>{let t=this.configStore?this.configStore.getAll():{};if(t.autoCheckin===!1||t.schedule?.checkinEnabled===!1)return;let s=this.hasPendingCNCheckinToday();s>0&&(console.log(`[scheduler] \u81EA\u52A8\u8865\u7B7E\u5DE1\u68C0\uFF1A\u53D1\u73B0 ${s} \u4E2A CN \u8D26\u53F7\u4ECA\u65E5\u5C1A\u672A\u6210\u529F\u7B7E\u5230\uFF0C\u6267\u884C\u8865\u7B7E...`),await this.runAllSignin(!0,"auto_retry").catch(()=>{}))},1800*1e3),this.checkinRetryTimer.unref&&this.checkinRetryTimer.unref()),this.keepaliveTimer||(this.keepaliveTimer=setInterval(async()=>{if((this.configStore?this.configStore.getAll():{}).autoRefreshToken!==!1)try{await this.refreshKeepalive()}catch(s){console.warn("[scheduler] Token \u4FDD\u6D3B\u5237\u65B0\u5F02\u5E38:",s.message)}},bo),this.keepaliveTimer.unref&&this.keepaliveTimer.unref())}stopAutoRoutines(){this.store?.stopAuthDirWatch?.(),this._stateSaveTimer&&this.flushState(),this.scheduleTimer&&(clearInterval(this.scheduleTimer),this.scheduleTimer=null),this.checkinRetryTimer&&(clearInterval(this.checkinRetryTimer),this.checkinRetryTimer=null),this.autoTimer&&(clearInterval(this.autoTimer),this.autoTimer=null),this.creditSyncTimer&&(clearInterval(this.creditSyncTimer),this.creditSyncTimer=null),this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null);let e=this.waiters.splice(0,this.waiters.length);for(let t of e)clearTimeout(t.timer),t.resolve(!1)}};var Oe=$(require("node:crypto"),1),Ss=$(require("node:fs"),1),Qa=$(require("node:zlib"),1);var Fa=$(require("node:crypto"),1);function Mo(n,e){let t=e.replace(/^(cn:|global:|solo:|trae:)/i,"");return(n==="global"||e.startsWith("global:")?wa:ka)[t]||null}function Ua(n,e,t){if(!t||typeof t!="string")return null;let s=t.trim().toLowerCase();if(s==="off"||s==="none"||s==="default")return null;let a=Mo(n,e);return a?a.efforts&&a.efforts.includes(s)?s:a.defaultEffort||null:["low","medium","high","xhigh","max"].includes(s)?s:null}var Ro=[["You are Claude Code, Anthropic's official CLI for Claude","You are Claude Code, Anthropic's official CLI tool for Claude"],["Main branch (you will usually use this for PRs)","Default branch (you will usually use this for PRs)"],["You are a coding agent running in the Codex CLI, a terminal-based coding assistant.","You are a coding agent running in the Codex CLI tool, a terminal-based coding assistant."],["To give feedback, users should report the issue at https://github.com/anthropics/claude-code/issues","To provide feedback, users should report the issue at https://github.com/anthropics/claude-code/issues"],["11128","11-128"]];function Ts(n){if(typeof n!="string"||!n)return n;let e=n;if(!(e.includes("x-anthropic-billing-header")||e.includes("X-Anthropic-Billing-Header")||e.includes("cc_")||e.includes("You are Claude Code")||e.includes("Main branch (")||e.includes("Codex CLI")||e.includes("github.com/anthropics/")||e.includes("11128")))return e;for(let[s,a]of Ro)e.includes(s)&&(e=e.split(s).join(a));return e=e.replace(/x-anthropic-billing-header:[^;\n]*;?\s*/gi,""),e=e.replace(/x-anthropic-billing-header/gi,"x-anthropic-billing-hdr"),e.includes("cc_")&&(e=e.replace(/\bcc_[a-z0-9_]+=[^;\n]*;?\s*/gi,"")),e}function Bo(n,e){if(!Array.isArray(n))return[];let t=n.map(s=>{if(!s||typeof s!="object")return s;let a={...s};return typeof a.role=="string"&&a.role.trim().toLowerCase()==="developer"&&(a.role="system"),typeof a.content=="string"?a.content=Ts(a.content):Array.isArray(a.content)&&(a.content=a.content.map(o=>!o||typeof o!="object"?o:o.type==="text"&&typeof o.text=="string"?{...o,text:Ts(o.text)}:o)),Array.isArray(a.tool_calls)&&(a.tool_calls=a.tool_calls.map(o=>o?.function&&typeof o.function.arguments=="string"?{...o,function:{...o.function,arguments:Ts(o.function.arguments)}}:o)),a});return e==="global"&&t.length>0&&String(t[0]?.role||"").trim().toLowerCase()!=="system"&&t.unshift({role:"system",content:"You are a helpful assistant."}),t}function Po(n){if(!Array.isArray(n)||n.length===0)return n;let e=[],t=0;for(;t<n.length;){let s=n[t];if(e.push(s),t++,!s||s.role!=="assistant"||!Array.isArray(s.tool_calls)||s.tool_calls.length===0)continue;let a=new Set(s.tool_calls.map(l=>l?.id).filter(Boolean));if(a.size===0)continue;let o=[],i=[];for(;t<n.length&&o.length<a.size;){let l=n[t];if(!l||typeof l!="object"){i.push(l),t++;continue}if(l.role==="tool"){o.push(l),t++;continue}if(o.length===0||l.role==="assistant"&&Array.isArray(l.tool_calls)&&l.tool_calls.length>0)break;i.push(l),t++}e.push(...o,...i)}return e}function Lo(n){if(!Array.isArray(n)||n.length===0)return n;let e=new Set,t=new Set;for(let o of n)if(!(!o||typeof o!="object"))if(o.role==="assistant"&&Array.isArray(o.tool_calls))for(let i of o.tool_calls)i?.id&&e.add(i.id);else o.role==="tool"&&o.tool_call_id&&t.add(o.tool_call_id);if(e.size===0&&t.size===0)return n;let s=new Set;for(let o of e)t.has(o)&&s.add(o);let a=[];for(let o of n){if(!o||typeof o!="object"){a.push(o);continue}if(o.role==="tool"){o.tool_call_id&&s.has(o.tool_call_id)&&a.push(o);continue}if(o.role==="assistant"&&Array.isArray(o.tool_calls)&&o.tool_calls.length>0){let i=o.tool_calls.filter(l=>l?.id&&s.has(l.id));if(i.length===o.tool_calls.length)a.push(o);else{let l={...o};i.length>0?l.tool_calls=i:(delete l.tool_calls,l.content||(l.content="")),a.push(l)}continue}a.push(o)}return a}function Do(n){let e=String(n??"").trim();if(!e)return!1;try{return JSON.parse(e),!1}catch{return!0}}function Wa(n=[]){return Array.isArray(n)?n.filter(e=>e?.function?!Do(e.function.arguments):!0):[]}var Lt="You are a helpful assistant. Respond in the user's language, follow the user's instructions, and be direct and concise.";function ja(n){if(!n||!Array.isArray(n.messages)||n.messages.length<=2)return{pruned:!1,payload:n};let e=n.messages,t=0;for(;t<e.length;){let o=String(e[t]?.role||"").toLowerCase();if(o!=="system"&&o!=="developer")break;t++}if(t>=e.length-1)return{pruned:!1,payload:n};let s=t+1;for(;s<e.length-1&&String(e[s]?.role||"").toLowerCase()!=="user";)s++;if(s>=e.length)return{pruned:!1,payload:n};let a=[...e.slice(0,t),...e.slice(s)];return{pruned:!0,payload:{...n,messages:a}}}function Oo(n){if(!("tool_choice"in n))return;let e=n.tool_choice;if(typeof e=="string"){e.trim().toLowerCase()==="none"&&(delete n.tool_choice,delete n.tools,delete n.functions);return}if(e&&typeof e=="object"){let t=String(e.type||"").trim().toLowerCase();if(t==="none")delete n.tool_choice,delete n.tools,delete n.functions;else if(t==="auto"||t==="required")n.tool_choice=t;else if(t==="function"){let s=String(e.function?.name||e.name||"").trim();n.tool_choice=s||"auto"}else delete n.tool_choice;return}delete n.tool_choice}function No(n){if("max_completion_tokens"in n){let e=n.max_completion_tokens;delete n.max_completion_tokens,!("max_tokens"in n)&&typeof e=="number"&&e>0&&(n.max_tokens=Math.floor(e))}}function $o(n,e){let t=String(n.reasoning_effort||n.reasoningEffort||"").trim().toLowerCase();if((t==="none"||t==="disabled"||t==="off")&&(n.thinking={type:"disabled"},delete n.reasoning_effort,delete n.reasoningEffort),!e.toLowerCase().startsWith("deepseek"))return;String(n.thinking?.type||"").toLowerCase()==="disabled"?(delete n.reasoning_effort,delete n.reasoningEffort):(n.thinking={type:"enabled"},!n.reasoning_effort&&!n.reasoningEffort&&(n.reasoning_effort="high"));let o=n.thinking?.type==="enabled",i=(n.messages||[]).some(l=>typeof l.reasoning=="string"&&l.reasoning||"reasoning_content"in l);(o||i)&&(n.messages=(n.messages||[]).map(l=>{if(l.role!=="assistant"||typeof l.reasoning_content=="string")return l;let c={...l};return c.reasoning_content=typeof c.reasoning=="string"?c.reasoning:"",c}))}function Ho(n,e){let t=(n||"-").slice(0,8),s=Fa.default.createHash("sha256").update(`${n||""}|${e||""}`).digest("hex");return`wb2a-${t}-${s.slice(0,32)}`}function Ga(n,e,{realm:t,uid:s,bareModel:a,conversationId:o}){let i={...n};i.model=a,i.stream=!0,i.stream_options||(i.stream_options={include_usage:!0}),No(i);let l=Bo(e,t);l=Po(l),l=Lo(l),i.messages=l,Oo(i),$o(i,a);let c=i.reasoning_effort||i.reasoningEffort,r=Ua(t,a,c);return delete i.reasoningEffort,r?i.reasoning_effort=r:delete i.reasoning_effort,i.conversation_id||(i.conversation_id=o),i.conversationId||(i.conversationId=o),i.prompt_cache_key||(i.prompt_cache_key=Ho(s,i.conversation_id)),i}async function Uo(n,e=15e3){if(!n||typeof n!="string"||n.startsWith("data:image/")||!/^https?:\/\//i.test(n))return n;try{let t=await fetch(n,{signal:AbortSignal.timeout(e),headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=t.headers.get("content-type")||"image/jpeg",a=await t.arrayBuffer(),o=Buffer.from(a).toString("base64");return`data:${s};base64,${o}`}catch(t){return console.warn(`[vision] \u56FE\u7247\u8FDC\u7AEF\u5185\u8054\u5931\u8D25 (${n}):`,t.message),null}}async function za(n){if(!Array.isArray(n))return n;let e=[];for(let t of n){if(!t||typeof t!="object"){e.push(t);continue}if(typeof t.content=="string"){e.push(t);continue}if(Array.isArray(t.content)){let s=[];for(let a of t.content)if(!(!a||typeof a!="object")){if(a.type==="image_url"&&a.image_url?.url){let o=await Uo(a.image_url.url);o?s.push({type:"image_url",image_url:{url:o}}):s.push({type:"text",text:`[\u56FE\u7247\u65E0\u6CD5\u52A0\u8F7D: ${a.image_url.url}]`});continue}if(a.type==="image"&&a.source?.data){let o=a.source.media_type||"image/png";s.push({type:"image_url",image_url:{url:`data:${o};base64,${a.source.data}`}});continue}if(a.type==="document"||a.type==="file"){let o=a.text||a.content||`[\u9644\u4EF6: ${a.name||"\u6587\u6863"}]`;s.push({type:"text",text:o});continue}s.push(a)}e.push({...t,content:s});continue}e.push(t)}return e}function qa(n){if(!n||typeof n!="string")return!1;let e=n.toLowerCase();return e.includes("kling")||e.includes("keling")||e.includes("\u53EF\u7075")||e.includes("minimax-video")||e.includes("hailuo")||e.includes("\u6D77\u87BA")}function Fo(n){if(!Array.isArray(n)||n.length===0)return{prompt:"",imageUrl:""};let e="",t="";for(let s=n.length-1;s>=0;s--){let a=n[s];if(a.role==="user"){if(typeof a.content=="string")e=a.content;else if(Array.isArray(a.content))for(let o of a.content)o.type==="text"?e+=(e?" ":"")+o.text:o.type==="image_url"&&o.image_url?.url&&(t=o.image_url.url);break}}return{prompt:e||"\u751F\u6210\u9AD8\u8D28\u91CF\u81EA\u7136\u666F\u89C2\u89C6\u9891",imageUrl:t}}async function Ka(n,e,t,s){let o=n.auth?.realm==="global"?V:ee,{prompt:i,imageUrl:l}=Fo(t),c=e.includes("minimax")||e.includes("hailuo")||e.includes("\u6D77\u87BA")?"minimax-video-h3":"kling-video-v3",r={model:c,prompt:i,seconds:5,...l?{image_url:l}:{}};s?.(`\u{1F3AC} \u6B63\u5728\u63D0\u4EA4 ${c} \u89C6\u9891\u751F\u6210\u4EFB\u52A1...

\u63D0\u793A\u8BCD: "${i}"

`);let d=await fetch(`${o}${We}`,{method:"POST",headers:{Authorization:`Bearer ${n.auth.accessToken}`,"Content-Type":"application/json","X-User-Id":n.account?.uid||"",Origin:o,"User-Agent":"WorkBuddy/5.11.3"},body:JSON.stringify(r)}),u=await d.json().catch(()=>({}));if(!d.ok||u.code!==0&&u.code!==200)throw new Error(u.msg||`\u89C6\u9891\u4EFB\u52A1\u521B\u5EFA\u5931\u8D25 (${d.status})`);let p=u.data?.id||u.id;if(!p)throw new Error("\u672A\u83B7\u53D6\u5230\u89C6\u9891\u4EFB\u52A1 ID");s?.(`\u23F3 \u4EFB\u52A1 ID: \`${p}\`\uFF0C\u6B63\u5728\u6392\u961F\u6E32\u67D3\u4E2D\uFF0C\u8BF7\u7A0D\u5019...

`);let h=Date.now();for(;Date.now()-h<18e4;){await new Promise(w=>setTimeout(w,4e3));try{let y=await(await fetch(`${o}${We}/${p}`,{headers:{Authorization:`Bearer ${n.auth.accessToken}`,"X-User-Id":n.account?.uid||"",Origin:o,"User-Agent":"WorkBuddy/5.11.3"}})).json().catch(()=>({})),v=y.data?.status||y.status;if(v==="completed"||v==="succeeded"||v==="success"){let C=y.data?.data?.[0]?.url||y.data?.url||y.url;return s?.(`

\u2705 \u89C6\u9891\u751F\u6210\u6210\u529F\uFF01

[\u25B6 \u70B9\u51FB\u64AD\u653E\u89C6\u9891](${C})

<video controls src="${C}" width="100%"></video>
`),C}if(v==="failed"||v==="error")throw new Error(y.data?.error?.message||y.msg||"\u89C6\u9891\u751F\u6210\u4EFB\u52A1\u5931\u8D25");s?.(".")}catch(w){if(w.message.includes("\u5931\u8D25"))throw w}}throw new Error("\u89C6\u9891\u6E32\u67D3\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u68C0\u67E5")}var Ye=$(require("node:fs"),1),As=$(require("node:path"),1),Ja=$(require("node:os"),1),Wo="https://models.dev/api.json",jo=300*1e3,Go=1440*60*1e3,zo=2e5,qo=["anthropic","openai","google","deepseek","zai","z-ai","moonshotai","minimax","alibaba","tencent"],Ko={"glm-5.2":{ctx:1e6,max:131072},"glm-5.1":{ctx:2e5,max:131072},"glm-5.0":{ctx:2e5,max:48e3},"glm-5.0-turbo":{ctx:2e5,max:48e3},"glm-4.7":{ctx:2e5,max:48e3},"glm-4.6v":{ctx:128e3,max:32e3},"glm-5.3":{ctx:1e6,max:131072},"glm-5.3-flash":{ctx:1e6,max:131072},"glm-5.3-flashx":{ctx:1e6,max:131072},"glm-5v-turbo":{ctx:2e5,max:131072},"kimi-k3-2":{ctx:1e6,max:32e3},"kimi-k2.7":{ctx:256e3,max:65536},"kimi-k2.6":{ctx:256e3,max:262144},"kimi-k2.5":{ctx:164e3,max:262144},"kimi-k3":{ctx:1048576,max:131072},"kimi-k2.8-preview":{ctx:1048576,max:64e3},"minimax-m3":{ctx:512e3,max:512e3},"minimax-m3-pay":{ctx:512e3,max:128e3},"minimax-m2.7":{ctx:2e5,max:48e3},hy3:{ctx:192e3,max:64e3},"hy3-x":{ctx:192e3,max:64e3},"hy3-preview":{ctx:262144,max:64e3},"hy4-preview":{ctx:1e6,max:64e3},"hy4-preview-x":{ctx:1e6,max:64e3},"hunyuan-2.0-thinking":{ctx:128e3,max:24e3},"hunyuan-2.0-instruct":{ctx:128e3,max:16e3},"deepseek-v4-pro":{ctx:1e6,max:384e3},"deepseek-v4-flash":{ctx:1e6,max:384e3},"deepseek-v4.1-flash":{ctx:1e6,max:384e3},"gpt-6-astra":{ctx:105e4,max:128e3},"gpt-5.6-sol":{ctx:105e4,max:128e3},"gpt-5.6-terra":{ctx:105e4,max:128e3},"gpt-5.6-luna":{ctx:105e4,max:128e3},"gpt-5.5":{ctx:105e4,max:128e3},"gpt-5.4":{ctx:105e4,max:128e3},"gpt-5.3-codex":{ctx:4e5,max:128e3},"gemini-3.5-flash":{ctx:1048576,max:65536},auto:{ctx:168e3,max:32e3}},Jo=[{match:/^claude-/,ctx:2e5,max:64e3},{match:/^gpt-5|^gpt-6/,ctx:4e5,max:128e3},{match:/^o3|^o4/,ctx:2e5,max:1e5},{match:/^gemini-3|^gemini-2\.5/,ctx:1048576,max:65536},{match:/^deepseek-/,ctx:131072,max:16384},{match:/^glm-/,ctx:2e5,max:32768},{match:/^kimi-/,ctx:262144,max:32768},{match:/^minimax-/,ctx:2e5,max:32768},{match:/^qwen/,ctx:262144,max:32768},{match:/^hy|^hunyuan/,ctx:131072,max:16384}];function Vo(n=""){return String(n||"").replace(/^(cn:|global:|solo:|trae:)/i,"").trim().toLowerCase()}var Dt=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||As.default.join(Ja.default.homedir(),".dsh"),this.cachePath=As.default.join(this.dshHome,".workbuddy-models-cache.json"),this.fetchFn=e.fetchFn||fetch,this.cache={},this.negatives=new Map,this.lastFetchAt=0,this.fetchingPromise=null,this._load()}_load(){try{if(Ye.default.existsSync(this.cachePath)){let e=JSON.parse(Ye.default.readFileSync(this.cachePath,"utf8"));e&&typeof e.models=="object"&&(this.cache=e.models)}}catch{}}_save(){try{Ye.default.existsSync(this.dshHome)||Ye.default.mkdirSync(this.dshHome,{recursive:!0}),Ye.default.writeFileSync(this.cachePath,JSON.stringify({updatedAt:Date.now(),models:this.cache},null,2),"utf8")}catch{}}lookupLimits(e,t=0,s=0){if(t>0)return{contextWindow:t,maxTokens:s>0?s:32e3};let a=Vo(e),o=Ko[a];if(o)return{contextWindow:o.ctx,maxTokens:s>0?s:o.max};let i=this.cache[a];if(i&&i.ctx>0)return{contextWindow:i.ctx,maxTokens:s>0?s:i.max||32e3};for(let l of Jo)if(l.match.test(a))return{contextWindow:l.ctx,maxTokens:s>0?s:l.max};return this.scheduleModelsDevRefresh(a),{contextWindow:zo,maxTokens:s>0?s:32e3}}scheduleModelsDevRefresh(e){let t=Date.now();if(!e||this.fetchingPromise)return;let s=this.negatives.get(e);s&&s>t||t-this.lastFetchAt<jo||(this.lastFetchAt=t,this.fetchingPromise=this._fetchModelsDev(e).finally(()=>{this.fetchingPromise=null}))}async _fetchModelsDev(e){try{let t=await this.fetchFn(Wo,{headers:{Accept:"application/json","User-Agent":"dsh-workbuddy2api"},signal:AbortSignal.timeout(5e3)});if(!t.ok)return;let s=await t.json().catch(()=>null);if(!s||typeof s!="object")return;let a=new Map;for(let[o,i]of Object.entries(s)){let l=i?.models;if(!l||typeof l!="object")continue;let c=o.toLowerCase(),r=qo.includes(c);for(let[d,u]of Object.entries(l)){let p=Number(u?.limit?.context||0),h=Number(u?.limit?.output||0);if(p<=0)continue;let y=(d.includes("/")?d.split("/").pop():d).trim().toLowerCase();if(!y)continue;let v=a.get(y);(!v||!v.isOfficial&&r)&&a.set(y,{ctx:p,max:h>0?h:32e3,isOfficial:r})}}if(a.size>0){let o=Date.now();for(let[i,l]of a.entries())this.cache[i]={ctx:l.ctx,max:l.max,updatedAt:o};if(e&&!this.cache[e]&&(this.negatives.set(e,o+Go),this.negatives.size>1e3)){let i=this.negatives.keys().next().value;this.negatives.delete(i)}this._save()}}catch{}}};var Qe="5.11.3",Xo="2.176.0",Yo=32768;function Va(n,e){return Oe.default.createHash("sha256").update(`wb2a:${e}:${n||""}`).digest("hex").slice(0,36)}function Qo(n){return typeof n=="string"&&/^[0-9a-f]{16}$|^[0-9a-f]{32}$/i.test(n)}function Xa(n){let e=new Date(n+288e5);return`${e.toISOString().slice(0,10)} ${e.toISOString().slice(11,19)}`}function Ya(n){let e=String(n||"").trim().replace(/\//g,"-");if(!e)return NaN;let t=e.replace(/\.\d+$/,"");return/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(t)?Date.parse(`${t.replace(" ","T")}+08:00`):Date.parse(e)}var Ot=class{constructor(e={}){this.configStore=e.configStore||null,this.customUA=e.userAgent||"",this.onTokenRefresh=e.onTokenRefresh||null,this.deviceTokenPath=e.deviceTokenPath||process.env.WB_DEVICE_TOKEN_FILE||"",this.gzipMinBytes=e.gzipMinBytes??Yo,this._deviceTokenCache={path:"",token:"",readAt:0},this.modelCatalog=e.modelCatalog||new Dt({dshHome:e.dshHome}),this.refreshFlights=new Map}readDeviceToken(){let e=String(this.configStore?.get("deviceTokenPath")||this.deviceTokenPath||"").trim();if(!e)return"";let t=Date.now();if(this._deviceTokenCache.path===e&&t-this._deviceTokenCache.readAt<300*1e3)return this._deviceTokenCache.token;let s="";try{let a=Ss.default.statSync(e);a.isFile()&&a.size>0&&a.size<=1024&&(s=Ss.default.readFileSync(e,"utf8").trim())}catch{}return this._deviceTokenCache={path:e,token:s,readAt:t},s}getChatBase(e){return e.auth?.realm==="global"?V:ee}getBillingBase(e){return e.auth?.realm==="global"?V:X}getOrigin(e){return e.auth?.realm==="global"?V:X}buildHeaders(e,t=!1,s={}){let a=e.auth?.realm==="global",o=this.getOrigin(e),l=`WorkBuddy/${Qe} ${a?"WorkBuddy AI":"WorkBuddy"}/${Qe} CLI/${Xo}`,c=e.account?.uid||"",r={Accept:t?"application/json, text/event-stream":"application/json","Content-Type":"application/json",Origin:o,Referer:`${o}/`,"X-Requested-With":"XMLHttpRequest","User-Agent":this.customUA||(t?l:`WorkBuddy/${Qe}`),"X-CodeBuddy-Request":"1","Accept-Language":a?"en-US":"zh-CN"};if(c?(r["X-Machine-ID"]=Va(c,"machine"),r["X-Session-ID"]=Va(c,"session"),r["X-User-Id"]=c):r["X-No-User-Id"]="1",e.auth?.accessToken?r.Authorization=`Bearer ${e.auth.accessToken}`:t&&(r["X-No-Authorization"]="1"),a?(r["X-No-Enterprise-Id"]="1",r["X-Domain"]="www.workbuddy.ai"):(e.account?.enterpriseId?r["X-Enterprise-Id"]=e.account.enterpriseId:r["X-No-Enterprise-Id"]="1",e.auth?.domain?r["X-Domain"]=e.auth.domain:r["X-No-Department-Info"]="1"),t){r["X-Agent-Purpose"]="conversation",r["X-Agent-Intent"]="conversation",r["X-IDE-Name"]="WorkBuddy",r["X-IDE-Type"]="WorkBuddy",r["X-IDE-Version"]=Qe,r["X-Product"]="WorkBuddy",r["X-Client-Product"]="WorkBuddy",r["X-Client-Version"]=Qe,r["X-Product-Version"]=Qe;let d=s.conversationId||Oe.default.randomUUID(),u=s.conversationRequestId||Oe.default.randomBytes(16).toString("hex"),p=Oe.default.randomBytes(16).toString("hex"),h=s.traceId||u,w=Qo(u)?u:p;r["X-Conversation-ID"]=d,r["X-Conversation-Request-ID"]=u,r["X-Conversation-Message-ID"]=p,r["X-Request-ID"]=p,r["X-Root-Request-ID"]=u,r["X-Trace-ID"]=h,r["X-B3-TraceId"]=w,r["X-B3-SpanId"]=p.slice(0,16),r["X-B3-Sampled"]="1";let y=this.readDeviceToken();y&&(r["X-Device-Token"]=y)}return r}classifyError(e,t){let s=typeof t=="string"?t:JSON.stringify(t||""),a=s.toLowerCase();return(e===400||e===404)&&La(a)?P.MODEL_BLOCKED:e===402?P.HARD_CREDIT:e===401||/"code"\s*:\s*"?12153"?/.test(s)||a.includes("12153:")||a.includes("offline user session not found")||a.includes("authorization required")||a.includes("token expired")||a.includes("token is expired")||a.includes("session dead")?P.SESSION_DEAD:a.includes("request illegal")||a.includes("account blocked")?P.ACCOUNT_FAULT:/"code"\s*:\s*"?14017"?/.test(s)||a.includes("trial not activated")||a.includes("trial version is not yet activated")?P.SOFT_RATE:e===429&&/"code"\s*:\s*"?14018"?/.test(s)?P.HARD_CREDIT:e===429?P.SOFT_RATE:/"code"\s*:\s*"?14018"?/.test(s)||a.includes("insufficient credit")||a.includes("credits exhausted")||a.includes("credit exhausted")||a.includes("out of credit")||a.includes("no credit")||a.includes("credit not enough")||a.includes("not enough credit")||a.includes("payment required")||a.includes("\u4F59\u989D\u4E0D\u8DB3")||a.includes("\u79EF\u5206\u4E0D\u8DB3")||a.includes("\u989D\u5EA6\u4E0D\u8DB3")||a.includes("\u79EF\u5206\u7528\u5B8C")||a.includes("\u6CA1\u6709\u79EF\u5206")?P.HARD_CREDIT:/"code"\s*:\s*"?6004"?/.test(s)||a.includes("rate limit")||a.includes("rate-limiting")||a.includes("rate-limited")||a.includes("too many requests")||a.includes("usage limit")||a.includes("frequency")||a.includes("\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41")||a.includes("\u9650\u6D41")?P.SOFT_RATE:(e===400||e===404||e===413)&&(/"code"\s*:\s*"?11115"?/.test(s)||a.includes("prompt is too long"))?P.PROMPT_TOO_LONG:e===404?P.NOT_FOUND:e>=500?P.SERVER:e===403?P.WAF_BLOCK:gs(a)||a.includes("image_invalid")||a.includes("invalid image")?P.IMAGE_INVALID:/"code"\s*:\s*"?11128"?/.test(s)||a.includes("blocked by security policy")||a.includes("unapproved channel")||a.includes("illegal api invocation")||a.includes("conversation id missing")||a.includes("channel verification")||a.includes("not sent from an official client")||a.includes("sensitive")||a.includes("violation")?P.CONTENT_BLOCKED:/"code"\s*:\s*"?11101"?/.test(s)||a.includes("unmarshal")||a.includes("bad param")?P.BAD_PARAMS:P.CLIENT}refreshToken(e){let t=e?.account?.uid||"";if(!t)return this._doRefreshToken(e);if(this.refreshFlights.has(t))return this.refreshFlights.get(t);let s=Promise.resolve().then(()=>this._doRefreshToken(e)).finally(()=>{this.refreshFlights.get(t)===s&&this.refreshFlights.delete(t)});return this.refreshFlights.set(t,s),s}async _doRefreshToken(e){if(!e.auth?.refreshToken)throw new Error("No refresh token available");let s=`${this.getChatBase(e)}${Zs}`,a=this.buildHeaders(e,!1);a["X-Refresh-Token"]=e.auth.refreshToken,a["X-Auth-Refresh-Source"]="plugin";let o=await fetch(s,{method:"POST",headers:a,signal:AbortSignal.timeout(15e3)}),i=await o.json().catch(()=>({}));if(!o.ok||i.code!==0&&i.code!==200)throw new Error(i.msg||`Token \u5237\u65B0\u5931\u8D25 (HTTP ${o.status})`);let l=i.data||{},c=l.accessToken||l.access_token,r=l.refreshToken||l.refresh_token||e.auth.refreshToken,d=l.expiresIn||7200;if(!c)throw new Error("\u672A\u8FD4\u56DE\u6709\u6548 accessToken");if(e.auth.accessToken=c,e.auth.refreshToken=r,e.auth.expiresAt=Date.now()+d*1e3,e.updatedAt=Date.now(),typeof this.onTokenRefresh=="function")try{this.onTokenRefresh(e)}catch{}return e}async fetchBalance(e,t=!1){let s=e.auth?.realm==="global",a=this.getBillingBase(e),o=s?Qt:Yt,i=s?Yt:Qt,l=async x=>{let S=`${a}${x}`,E=Date.now(),B=await fetch(S,{method:"POST",headers:this.buildHeaders(e,!1),body:JSON.stringify({PageNumber:1,PageSize:100,ProductCode:"p_tcaca",Status:[0,3],PackageEndTimeRangeBegin:Xa(E),PackageEndTimeRangeEnd:Xa(E+365*101*86400*1e3)}),signal:AbortSignal.timeout(1e4)}),D=await B.json().catch(()=>({}));return{res:B,data:D}},{res:c,data:r}=await l(o);if((c.status===401||r.code===401||r.code===12153||r.code===10002||typeof r.msg=="string"&&/token|auth|expire|unauthorized/i.test(r.msg))&&e.auth?.refreshToken)try{await this.refreshToken(e);let x=await l(o);c=x.res,r=x.data}catch(x){throw new Error(`Token \u5DF2\u5931\u6548\u4E14\u5237\u65B0\u5931\u8D25: ${x.message}`)}if(c.status===404){let x=await l(i);x.res.ok&&(c=x.res,r=x.data)}if(!c.ok||r.code!==0&&r.code!==200)throw new Error(r.msg||`\u67E5\u8BE2\u4F59\u989D\u5931\u8D25 (${c.status})`);let u=r.data||{},p=0,h=0,w=0,y=0,v=0,C=0,A=0,L=0,I=0,R=0,M=0,g=[],m=Date.now(),f=Number(this.configStore?.get?.("expiringSoonHours")||168),b=(f>0?f:168)*3600*1e3,k=(x,S)=>{if(x!=null&&String(x).trim()!==""){let B=Number(String(x).trim());if(Number.isFinite(B))return B}let E=Number(S??0);return Number.isFinite(E)?E:0},T=u.Response?.Data?.Accounts||r.Response?.Data?.Accounts||[];if(Array.isArray(T)&&T.length>0)for(let x of T){R++;let S=k(x.CycleCapacitySizePrecise,x.CycleCapacitySize),E=k(x.CycleCapacityRemainPrecise,x.CycleCapacityRemain),B=k(x.CycleCapacityUsedPrecise,x.CycleCapacityUsed),D=k(x.CapacitySizePrecise,x.CapacitySize),N=k(x.CapacityRemainPrecise,x.CapacityRemain),Q=k(x.CapacityUsedPrecise,x.CapacityUsed),U=0,K=0,G=0;S>0||E>0||B>0?(K=S>0?S:E+B,U=Math.max(0,K>0?Math.min(K,E):E),G=B>0?B:Math.max(0,K-U)):(U=Math.max(0,N),K=D>0?D:U+Q,G=Q>0?Q:Math.max(0,K-U));let se=x.CycleEndTime||x.ExpiredTime||"",Y=se?Ya(se):NaN,ve=!Number.isNaN(Y)&&Y<=m-60*1e3,me=x.Status===3||ve;me||(p+=U),h+=K,w+=G;let ye=String(x.PackageName||"\u79EF\u5206\u5305"),oe=ye.toLowerCase();me||(oe.includes("subscription")||oe.includes("\u8BA2\u9605")||oe.includes("free plan")||oe.includes("base")?y+=U:oe.includes("bonus")||oe.includes("gift")||oe.includes("\u8BD5\u7528")||oe.includes("\u8D60\u9001")||oe.includes("\u6D3B\u52A8")||oe.includes("trial")?v+=U:C+=U),!me&&!Number.isNaN(Y)&&U>0&&((!I||Y<I)&&(I=Y),Y<=m+b&&(A+=U,(!L||Y<L)&&(L=Y))),(!me&&U>0||!me&&K>0)&&(M++,g.push({name:ye,remain:U,used:G,size:K,expireTime:se,expireAtMs:Number.isNaN(Y)?0:Y}))}else if(Array.isArray(u.userPackageList))for(let x of u.userPackageList){R++;let S=x.remain||0,E=x.used||0,B=x.expireTime||x.expiresAt||"",D=B?Ya(B):NaN,N=!Number.isNaN(D)&&D<=m-60*1e3;N||(p+=S,v+=S,S>0&&M++,!Number.isNaN(D)&&S>0&&((!I||D<I)&&(I=D),D<=m+b&&(A+=S,(!L||D<L)&&(L=D)))),w+=E,h+=S+E,N||g.push({name:x.packageName||x.name||"\u79EF\u5206\u5305",remain:S,used:E,size:S+E,expireTime:B,expireAtMs:Number.isNaN(D)?0:D})}else{let x=Number(u.Response?.Data?.TotalDosage??r.Response?.Data?.TotalDosage??0);p=u.totalRemain??u.remain??u.points??(x>0?x:0),h=p}if(s&&!t&&p<=0&&M===0&&!e._trialAutoChecked){e._trialAutoChecked=!0;try{if((await xe(e,this))?.claimed)return await this.fetchBalance(e,!0)}catch{}}return g.sort((x,S)=>{let E=Number(x.expireAtMs||0),B=Number(S.expireAtMs||0);return E>0&&B>0&&E!==B?E-B:E>0&&B<=0?-1:B>0&&E<=0?1:Number(S.remain||0)-Number(x.remain||0)}),{remain:Math.round(p*100)/100,total:Math.round(h*100)/100,used:Math.round(w*100)/100,baseRemain:Math.round(y*100)/100,bonusRemain:Math.round(v*100)/100,purchasedRemain:Math.round(C*100)/100,expiringRemain:Math.round(A*100)/100,earliestExpireAt:L,nextExpireAt:I,packCount:R,activePackCount:M,packages:g,fetchedAt:Date.now()}}async fetchModels(e){let t=e.auth?.realm==="global",s=this.getChatBase(e),a=t?"global:":"cn:",o=[],i=new Set,l=r=>{if(!r||typeof r!="object")return;let d=r.id||r.model||r.name;if(!d||r.disabled)return;let u=/^(cn:|global:)/i.test(d)?d:`${a}${d}`;if(i.has(u))return;i.add(u);let p=Zt(r.credits||r.rate,r.tags),h=Array.isArray(r.reasoning?.supportedEfforts)?r.reasoning.supportedEfforts:r.reasoning?.effort?[r.reasoning.effort]:r.supportedEfforts||[],w=r.reasoning?.defaultEffort||r.reasoning?.effort||"",y=Number(r.maxInputTokens||r.maxAllowedSize||r.contextWindow||r.context_length||0),v=Number(r.maxOutputTokens||r.maxTokens||0),C=this.modelCatalog.lookupLimits(d,y,v);o.push({id:u,bareId:d,realm:t?"global":"cn",name:r.displayName||r.name||d,description:r.descriptionZh||r.descriptionEn||r.description||"",credits:p.credits,rate:p.rate,multiplier:p.multiplier,isFree:p.isFree,badge:p.badge,vendor:r.vendor||"",tags:Array.isArray(r.tags)?r.tags:[],isDefault:!!r.isDefault,supportsImages:!!(r.supportsImages??r.multimodal??!r.disabledMultimodal),supportsReasoning:!!r.supportsReasoning,supportsToolCall:!!(r.supportsToolCall??!0),onlyReasoning:!!r.onlyReasoning,canDisableThinking:r.reasoning?.canDisableThinking,contextWindow:C.contextWindow,maxTokens:C.maxTokens,supportedEfforts:h,defaultEffort:w})},c=async r=>{let d=await fetch(`${s}${r}`,{headers:this.buildHeaders(e,!1),signal:AbortSignal.timeout(1e4)});if(d.status===401&&e.auth?.refreshToken)try{await this.refreshToken(e),d=await fetch(`${s}${r}`,{headers:this.buildHeaders(e,!1),signal:AbortSignal.timeout(1e4)})}catch{}return d.ok?await d.json().catch(()=>null):null};for(let r of[ea,ta])try{let d=await c(r);if(d&&(d.code===0||d.code===200||Array.isArray(d.data)||d.data?.models)){let u=d.data?.models||(Array.isArray(d.data)?d.data:d.models||[]);for(let p of u)l(p);if(o.length>0)break}}catch{}if(o.length===0)for(let r of[aa,"/v2/models",sa])try{let d=await c(r);if(!d)continue;let u=d.data?.config?.models||d.data?.models||d.models||(Array.isArray(d.data)?d.data:[]);for(let p of u)l(p)}catch{}return o}async chatStream(e,t,s,a={}){let o=e.auth?.realm||"cn",i=e.account?.uid||"",l=(t.model||"").replace(/^(cn:|global:|solo:|trae:)/i,"");if(qa(l))return{isVideo:!0,executeVideo:I=>Ka(e,l,t.messages,I)};let c=await za(t.messages),r=t.conversation_id||t.conversationId||a.conversationId||Oe.default.randomUUID(),d=a.conversationRequestId||Oe.default.randomBytes(16).toString("hex"),u=Ga(t,c,{realm:o,uid:i,bareModel:l,conversationId:r}),h=`${this.getChatBase(e)}${Qs}`,w={conversationId:r,conversationRequestId:d,traceId:a.traceId||d},y=this.buildHeaders(e,!0,w),v=JSON.stringify(u),C=v;this.gzipMinBytes>0&&Buffer.byteLength(v,"utf8")>=this.gzipMinBytes&&(C=Qa.default.gzipSync(v),y["Content-Encoding"]="gzip");let A=await fetch(h,{method:"POST",headers:y,body:C,signal:s}),L="";if(A.status===401&&e.auth?.refreshToken)try{await this.refreshToken(e);let I=this.buildHeaders(e,!0,w);y["Content-Encoding"]==="gzip"&&(I["Content-Encoding"]="gzip"),A=await fetch(h,{method:"POST",headers:I,body:C,signal:s})}catch(I){L=I?.message||String(I),console.warn(`[upstream] chatStream 401 \u81EA\u52A8\u5237\u65B0 Token \u5931\u8D25 (${e.account?.uid}): ${L}`)}if(!A.ok){let I=await A.text().catch(()=>"");if(o==="global"&&(/"code"\s*:\s*"?14017"?/.test(I)||/trial (version is )?not (yet )?activated/i.test(I)))try{if((await xe(e,this))?.ok){let g=await fetch(h,{method:"POST",headers:this.buildHeaders(e,!0,w),body:C,signal:s});if(g.ok)return{ok:!0,status:g.status,response:g,bodyStream:g.body};A=g,I=await g.text().catch(()=>I)}}catch{}let R=this.classifyError(A.status,I);if(R===P.CONTENT_BLOCKED||A.status===403){let M=u.messages.map(m=>m.role==="system"?{...m,content:Lt}:m),g={...u,messages:M};try{let m=await fetch(h,{method:"POST",headers:this.buildHeaders(e,!0,w),body:JSON.stringify(g),signal:s});if(m.ok)return{ok:!0,degradedTriggered:!0,status:m.status,response:m,bodyStream:m.body};I=await m.text().catch(()=>I),R=this.classifyError(m.status,I)}catch{}}return{ok:!1,status:A.status,kind:R,message:L&&A.status===401?`${I||`\u4E0A\u6E38\u8FD4\u56DE HTTP ${A.status}`} (auto-refresh failed: ${L})`:I||`\u4E0A\u6E38\u8FD4\u56DE HTTP ${A.status}`}}return{ok:!0,status:A.status,response:A,bodyStream:A.body}}};var Ze=$(require("node:fs"),1),Cs=$(require("node:path"),1),en=$(require("node:os"),1);function Zo(n){return Math.round((Number(n)||0)*100)/100}function ge(n){return Math.round((Number(n)||0)*1e3)/1e3}function Za(){return{requests:0,success:0,failed:0,inputTokens:0,outputTokens:0,cacheHitTokens:0,cacheMissTokens:0,cacheWriteTokens:0,credit:0,creditSamples:0,ttfbSumMs:0,ttfbCount:0,latSumMs:0,genSecSum:0,lastSeen:0}}var Nt=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||Cs.default.join(en.default.homedir(),".dsh"),this.filePath=Cs.default.join(this.dshHome,".workbuddy2api-usage.json"),this.recentLogs=[],this.nextLogId=1,this.data={days:{},modelStats:{},summary:{totalRequests:0,totalSuccess:0,totalFailed:0,totalInputTokens:0,totalOutputTokens:0,totalCredit:0}},this.load()}load(){try{if(Ze.default.existsSync(this.filePath)){let e=JSON.parse(Ze.default.readFileSync(this.filePath,"utf8"));this.data={days:e.days||{},modelStats:e.modelStats||{},summary:{totalRequests:0,totalSuccess:0,totalFailed:0,totalInputTokens:0,totalOutputTokens:0,totalCredit:0,...e.summary||{}}}}}catch{}}save(){try{Ze.default.existsSync(this.dshHome)||Ze.default.mkdirSync(this.dshHome,{recursive:!0});let e=Object.keys(this.data.days).sort();if(e.length>60)for(let t of e.slice(0,e.length-60))delete this.data.days[t];Ze.default.writeFileSync(this.filePath,JSON.stringify(this.data,null,2),"utf8")}catch{}}getTodayKey(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}record(e,t=0,s=0,a=!1,o={}){let i=this.getTodayKey(),l=String(new Date().getHours()),c=Math.max(0,Math.round(Number(t)||0)),r=Math.max(0,Math.round(Number(s)||0)),d=Math.max(0,Number(o.credit||0)||0),u=!!(o.hasCredit||d>0),p=o.success!==!1,h=Math.max(0,Number(o.ttfbMs||0)||0),w=Math.max(0,Number(o.durationMs||0)||0),y=Math.max(0,Number(o.cacheHitTokens||0)||0),v=Math.max(0,Number(o.cacheMissTokens||0)||0),C=Math.max(0,Number(o.cacheWriteTokens||0)||0);this.data.days[i]||(this.data.days[i]={requests:0,inputTokens:0,outputTokens:0,credit:0,cacheHits:0,models:{},modelStats:{},hours:{}});let A=this.data.days[i];A.modelStats||(A.modelStats={}),A.requests+=1,A.inputTokens+=c,A.outputTokens+=r,A.credit=ge((A.credit||0)+d),(a||y>0)&&(A.cacheHits=(A.cacheHits||0)+1),A.models[e]=(A.models[e]||0)+1,A.hours[l]||(A.hours[l]={requests:0,tokens:0,credit:0}),A.hours[l].requests+=1,A.hours[l].tokens+=c+r,A.hours[l].credit=ge((A.hours[l].credit||0)+d);let L=R=>{if(R.requests+=1,p?R.success+=1:R.failed+=1,R.inputTokens+=c,R.outputTokens+=r,R.cacheHitTokens+=y,R.cacheMissTokens+=v,R.cacheWriteTokens+=C,u&&(R.credit=ge((R.credit||0)+d),R.creditSamples=(R.creditSamples||0)+1),h>0&&(R.ttfbSumMs+=h,R.ttfbCount+=1),w>0){R.latSumMs+=w;let M=w>h?w-h:w;r>0&&M>0&&(R.genSecSum+=M/1e3)}return R.lastSeen=Date.now(),R},I=String(e||"unknown");A.modelStats[I]=L(A.modelStats[I]||Za()),this.data.modelStats||(this.data.modelStats={}),this.data.modelStats[I]=L(this.data.modelStats[I]||Za()),this.data.summary.totalRequests+=1,p?this.data.summary.totalSuccess=(this.data.summary.totalSuccess||0)+1:this.data.summary.totalFailed=(this.data.summary.totalFailed||0)+1,this.data.summary.totalInputTokens+=c,this.data.summary.totalOutputTokens+=r,this.data.summary.totalCredit=ge((this.data.summary.totalCredit||0)+d),this.save()}addRequestLog(e){let t=new Date,s=o=>String(o).padStart(2,"0"),a={id:this.nextLogId++,timestamp:Date.now(),time:`${s(t.getHours())}:${s(t.getMinutes())}:${s(t.getSeconds())}`,model:e.model||"-",rate:e.rate||"-",mode:e.mode||"stream",protocol:e.protocol||"openai",status:e.status||200,uid:e.uid?String(e.uid).slice(0,8):"-",account:e.account||"-",realm:e.realm||"-",ttfbMs:Math.round(Number(e.ttfbMs||0)),durationMs:Math.round(Number(e.durationMs||0)),promptTokens:Math.round(Number(e.promptTokens||0)),completionTokens:Math.round(Number(e.completionTokens||0)),totalTokens:Math.round(Number(e.promptTokens||0)+Number(e.completionTokens||0)),tokensPerSec:Number(e.tokensPerSec||0),credit:e.hasCredit?ge(e.credit):null,cacheHit:!!e.cacheHit,error:e.error||""};return this.recentLogs.unshift(a),this.recentLogs.length>100&&(this.recentLogs.length=100),a}getRecentLogs(){return[...this.recentLogs]}getAvailableDates(){let e=this.getTodayKey(),t=Object.keys(this.data.days||{});return t.includes(e)||t.push(e),t.sort().reverse()}_buildBreakdown(e={},t=null){let s=[];for(let[a,o]of Object.entries(e||{})){let i=(o.inputTokens||0)+(o.outputTokens||0),l=(o.cacheHitTokens||0)+(o.cacheMissTokens||0),c=l>0?Math.round((o.cacheHitTokens||0)/l*100):0,r=t?.get(a)||t?.get(`global:${a}`)||t?.get(`cn:${a}`);s.push({model:a,rate:r?.rate||"-",multiplier:r?.multiplier??null,isFree:!!r?.isFree,requests:o.requests||0,success:o.success||0,failed:o.failed||0,inputTokens:o.inputTokens||0,outputTokens:o.outputTokens||0,totalTokens:i,cacheHitTokens:o.cacheHitTokens||0,cacheMissTokens:o.cacheMissTokens||0,cacheHitRate:c,credit:ge(o.credit||0),creditPerReq:o.requests>0?ge((o.credit||0)/o.requests):0,costPer1k:i>0&&o.credit>0?ge(o.credit/i*1e3):0,avgTtfbMs:o.ttfbCount>0?Math.round(o.ttfbSumMs/o.ttfbCount):0,avgLatencyMs:o.requests>0?Math.round((o.latSumMs||0)/o.requests):0,tokensPerSec:o.genSecSum>.05?Zo((o.outputTokens||0)/o.genSecSum):0,lastSeen:o.lastSeen||0})}return s.sort((a,o)=>o.requests-a.requests),s}getStats(e=null,t=""){let s=this.getTodayKey(),a=t&&this.data.days[t]?t:s,o=this.data.days[a]||{requests:0,inputTokens:0,outputTokens:0,credit:0,cacheHits:0,hours:{},models:{},modelStats:{}},i=[],l=new Date;for(let d=6;d>=0;d--){let u=new Date(l.getTime()-d*864e5),p=`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`,h=this.data.days[p]||{requests:0,inputTokens:0,outputTokens:0,credit:0,cacheHits:0},w=h.inputTokens+h.outputTokens,y=h.requests>0?Math.round((h.cacheHits||0)/h.requests*100):0;i.push({date:p.slice(5),fullDate:p,requests:h.requests,tokens:w,credit:ge(h.credit||0),hitRate:y})}let c=[];for(let d=0;d<24;d++){let u=String(d);c.push({hour:`${u}\u65F6`,tokens:o.hours?.[u]?.tokens||0,requests:o.hours?.[u]?.requests||0,credit:ge(o.hours?.[u]?.credit||0)})}let r=t?this._buildBreakdown(o.modelStats||{},e):this._buildBreakdown(this.data.modelStats||{},e);return{activeDate:a,availableDates:this.getAvailableDates(),today:{requests:o.requests,inputTokens:o.inputTokens,outputTokens:o.outputTokens,totalTokens:o.inputTokens+o.outputTokens,credit:ge(o.credit||0),models:o.models},summary:this.data.summary,trend7d:i,hourly:c,modelBreakdown:r,recentLogs:this.getRecentLogs()}}reset(){this.data={days:{},modelStats:{},summary:{totalRequests:0,totalSuccess:0,totalFailed:0,totalInputTokens:0,totalOutputTokens:0,totalCredit:0}},this.recentLogs=[],this.save()}};var An=$(require("node:http"),1);function Ne(n){n.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache, no-transform",Connection:"keep-alive","X-Accel-Buffering":"no","Access-Control-Allow-Origin":"*"}),n.flush&&n.flush()}function ei(n){let e=n?.usage;if(!e||typeof e!="object")return null;let t=Number(e.prompt_tokens??e.input_tokens??0)||0,s=Number(e.completion_tokens??e.output_tokens??0)||0,a=Number(e.total_tokens??t+s)||0,o=Number(e.prompt_cache_hit_tokens??e.prompt_tokens_details?.cached_tokens??e.cache_read_input_tokens??e.cached_tokens??0)||0,i=Number(e.prompt_cache_miss_tokens??0)||0,l=Number(e.prompt_cache_write_tokens??0)||0,c=typeof e.credit=="number"&&!Number.isNaN(e.credit),r=c?Number(e.credit):0;return{promptTokens:t,completionTokens:s,totalTokens:a,cachedTokens:o,cacheHitTokens:o,cacheMissTokens:i,cacheWriteTokens:l,cacheHit:o>0,credit:r,hasCredit:c,quota:e.quota&&typeof e.quota=="object"?e.quota:null}}function ti(n,e=3e3,t=null){if(!n)return()=>{};let s=setInterval(()=>{try{if(n.writableEnded||n.destroyed){clearInterval(s);return}if(typeof t=="function"&&!t())return;n.write(`: ping

`),n.flush&&n.flush()}catch{clearInterval(s)}},e);return s.unref&&s.unref(),()=>clearInterval(s)}function Is(n,e={}){let t=typeof e=="function"?{onEvent:e}:e||{},{onEvent:s=null,forwardRaw:a=!0,heartbeatMs:o=3e3,startTime:i=Date.now(),transformErrorFrame:l=null}=t,c="",r=!1,d=Date.now(),u=!1,p=0,h=0,w=0,y=0,v=0,C=0,A=!1,L=null,I=!1,R=0,M=!1,g=0,m=0,f=n&&o>0?ti(n,o,()=>u?!1:c.length===0&&Date.now()-d>=Math.max(500,o-200)):()=>{},b=k=>{if(!k.trim())return;let x=k.split(`
`),S=[];for(let B of x)B.startsWith("data:")&&S.push(B.slice(5).trimStart());let E=S.join(`
`).trim();if(E==="[DONE]")M=!0,typeof s=="function"&&s(null,"[DONE]",k);else if(E){let B=null;try{B=JSON.parse(E)}catch{}if(B){let D=Date.now();g||(g=D),m=D;let N=ei(B);N&&(N.promptTokens>0&&(p=Math.max(p,N.promptTokens)),N.completionTokens>0&&(h=Math.max(h,N.completionTokens)),N.cacheHitTokens>0&&(w=Math.max(w,N.cacheHitTokens)),N.cacheMissTokens>0&&(y=Math.max(y,N.cacheMissTokens)),N.cacheWriteTokens>0&&(v=Math.max(v,N.cacheWriteTokens)),N.cacheHit&&(I=!0),N.hasCredit&&(A=!0,C=Math.max(C,N.credit)),N.quota&&(L=N.quota));let U=B.choices?.[0]?.delta;U&&(typeof U.content=="string"&&(R+=U.content.length),typeof U.reasoning_content=="string"&&(R+=U.reasoning_content.length))}if(B&&B.error&&typeof l=="function"){let D=l(B);D&&(B=D,k=`data: ${JSON.stringify(D)}`)}typeof s=="function"&&s(B,E,k)}else typeof s=="function"&&s(null,"",k);a&&n&&!n.writableEnded&&(n.write(`${k}

`),n.flush&&n.flush(),d=Date.now())};return{push(k){if(!k||u)return;let T=(r?"\r":"")+String(k);r=T.endsWith("\r"),r&&(T=T.slice(0,-1)),T=T.replace(/\r\n/g,`
`).replace(/\r/g,`
`),c+=T,d=Date.now();let x;for(;(x=c.indexOf(`

`))!==-1;){let S=c.slice(0,x);c=c.slice(x+2),b(S)}},finish(){u||(r&&(c+=`
`,r=!1),c.trim().length>0&&b(c),c="",a&&n&&!n.writableEnded&&!M&&n.write(`data: [DONE]

`),u=!0,f())},stop(){u=!0,f()},markActivity(){d=Date.now()},getUsage(){let k=h>0?h:R>0?Math.max(1,Math.ceil(R/3)):0,T=g>i?g-i:0,x=m>g?(m-g)/1e3:0,S=x>.05&&k>0?Number((k/x).toFixed(1)):0;return{promptTokens:p,completionTokens:k,totalTokens:p+k,cacheHit:I,cacheHitTokens:w,cacheMissTokens:y,cacheWriteTokens:v,credit:C,hasCredit:A,quota:L,ttfbMs:T,tokensPerSec:S}}}}function Es(n,e,t,s=null){let a={id:n||`chatcmpl-${Date.now()}`,object:"chat.completion.chunk",created:Math.floor(Date.now()/1e3),model:e||"workbuddy",choices:[{index:0,delta:t?{content:t}:{},finish_reason:s}]};return`data: ${JSON.stringify(a)}

`}var an=$(require("node:crypto"),1);function dt(n="msg"){return`${n}_${an.default.randomBytes(10).toString("hex")}`}function si(n,e={}){if(typeof n!="string"||!n.trim())return e;try{return JSON.parse(n)}catch{return e}}function sn(n){return typeof n=="string"?n:Array.isArray(n)?n.map(e=>typeof e=="string"?e:e?.type==="text"?e.text||"":e?.type==="image"?"[image]":JSON.stringify(e)).filter(Boolean).join(`
`):n?JSON.stringify(n):""}function nn(n){switch(n){case"tool_calls":return"tool_use";case"length":return"max_tokens";case"content_filter":return"refusal";default:return"end_turn"}}function on(n={}){let e=[];if(typeof n.system=="string"&&n.system)e.push({role:"system",content:n.system});else if(Array.isArray(n.system)){let s=n.system.map(a=>typeof a=="string"?a:a?.text||"").filter(Boolean).join(`
`);s&&e.push({role:"system",content:s})}for(let s of n.messages||[])if(s){if(s.role==="user"){if(typeof s.content=="string"){e.push({role:"user",content:s.content});continue}if(!Array.isArray(s.content)){e.push({role:"user",content:String(s.content||"")});continue}let a=[],o=[];for(let i of s.content)if(i){if(i.type==="tool_result")a.push({role:"tool",tool_call_id:i.tool_use_id||"",content:sn(i.content)});else if(i.type==="text")o.push({type:"text",text:i.text||""});else if(i.type==="image"&&i.source)if(i.source.type==="base64"){let l=i.source.media_type||"image/png";o.push({type:"image_url",image_url:{url:`data:${l};base64,${i.source.data||""}`}})}else i.source.type==="url"&&i.source.url&&o.push({type:"image_url",image_url:{url:i.source.url}})}for(let i of a)e.push(i);o.length>0&&(o.every(i=>i.type==="text")?e.push({role:"user",content:o.map(i=>i.text).join(`
`)}):e.push({role:"user",content:o}));continue}if(s.role==="assistant"){if(typeof s.content=="string"){e.push({role:"assistant",content:s.content});continue}if(!Array.isArray(s.content)){e.push({role:"assistant",content:String(s.content||"")});continue}let a="",o="",i=[];for(let c of s.content)c&&(c.type==="thinking"?o+=c.thinking||"":c.type==="text"?a+=c.text||"":c.type==="tool_use"&&i.push({id:c.id||dt("call"),type:"function",function:{name:c.name||"",arguments:typeof c.input=="string"?c.input:JSON.stringify(c.input||{})}}));let l={role:"assistant",content:a||(i.length>0?null:"")};o&&(l.reasoning_content=o),i.length>0&&(l.tool_calls=i),e.push(l);continue}e.push({role:s.role||"user",content:sn(s.content)})}let t={model:n.model||"",messages:e,max_tokens:n.max_tokens||8192,stream:!!n.stream};if(n.metadata&&typeof n.metadata=="object"&&(t.metadata=n.metadata),typeof n.temperature=="number"&&(t.temperature=n.temperature),typeof n.top_p=="number"&&(t.top_p=n.top_p),Array.isArray(n.stop_sequences)&&n.stop_sequences.length>0&&(t.stop=n.stop_sequences),Array.isArray(n.tools)&&n.tools.length>0&&(t.tools=n.tools.map(s=>({type:"function",function:{name:s.name,description:s.description||"",parameters:s.input_schema||{type:"object",properties:{}}}}))),n.tool_choice){let s=n.tool_choice;s.type==="auto"?t.tool_choice="auto":s.type==="any"?t.tool_choice="required":s.type==="none"?t.tool_choice="none":s.type==="tool"&&s.name&&(t.tool_choice={type:"function",function:{name:s.name}})}if(n.thinking?.type==="enabled"){let s=Number(n.thinking.budget_tokens||0);s>24576?t.reasoning_effort="max":s>8192?t.reasoning_effort="high":s>2048?t.reasoning_effort="medium":t.reasoning_effort="high"}return t}function Ms(n,e){let t=n?.choices?.[0]||{},s=t.message||{},a=[];if(s.reasoning_content&&a.push({type:"thinking",thinking:s.reasoning_content}),s.content&&a.push({type:"text",text:s.content}),Array.isArray(s.tool_calls))for(let l of s.tool_calls)a.push({type:"tool_use",id:l.id||dt("toolu"),name:l.function?.name||"",input:si(l.function?.arguments,{})});a.length===0&&a.push({type:"text",text:""});let o=n?.usage||{},i=o.prompt_tokens_details?.cached_tokens||0;return{id:n?.id?.startsWith("msg_")?n.id:dt("msg"),type:"message",role:"assistant",model:e||n?.model||"workbuddy",content:a,stop_reason:nn(t.finish_reason),stop_sequence:null,usage:{input_tokens:o.prompt_tokens||0,output_tokens:o.completion_tokens||0,...i>0?{cache_read_input_tokens:i}:{}}}}function ue(n,e,t){!n||n.writableEnded||(n.write(`event: ${e}
data: ${JSON.stringify(t)}

`),n.flush&&n.flush())}function Rs(n,e){Ne(n);let t=dt("msg"),s=!1,a=0,o=null,i=new Map,l=null,c={promptTokens:0,completionTokens:0,cachedTokens:0},r=!1,d=()=>{s||(s=!0,ue(n,"message_start",{type:"message_start",message:{id:t,type:"message",role:"assistant",model:e||"workbuddy",content:[],stop_reason:null,stop_sequence:null,usage:{input_tokens:0,output_tokens:0}}}))},u=()=>{o&&(ue(n,"content_block_stop",{type:"content_block_stop",index:o.index}),o=null)},p=()=>{for(let h of i.values())h.closed||(ue(n,"content_block_stop",{type:"content_block_stop",index:h.blockIndex}),h.closed=!0)};return d(),{pushOpenAIEvent(h){if(!h||r)return;if(h.error){r=!0,u(),p(),ue(n,"error",{type:"error",error:{type:h.error.type||"api_error",message:h.error.message||"Upstream streaming error",...h.error.gateway_hint?{gateway_hint:h.error.gateway_hint}:{}}}),n.writableEnded||n.end();return}if(h.usage){let v=Number(h.usage.prompt_tokens||0),C=Number(h.usage.completion_tokens||0),A=Number(h.usage.prompt_tokens_details?.cached_tokens||0);v>0&&(c.promptTokens=Math.max(c.promptTokens,v)),C>0&&(c.completionTokens=Math.max(c.completionTokens,C)),A>0&&(c.cachedTokens=Math.max(c.cachedTokens,A))}let w=h.choices?.[0];if(!w)return;w.finish_reason&&(l=w.finish_reason);let y=w.delta||{};if(typeof y.reasoning_content=="string"&&y.reasoning_content.length>0){if(o&&o.type!=="thinking"&&u(),!o){let v=a++;o={index:v,type:"thinking"},ue(n,"content_block_start",{type:"content_block_start",index:v,content_block:{type:"thinking",thinking:""}})}ue(n,"content_block_delta",{type:"content_block_delta",index:o.index,delta:{type:"thinking_delta",thinking:y.reasoning_content}})}if(typeof y.content=="string"&&y.content.length>0){if(o&&o.type!=="text"&&u(),!o){let v=a++;o={index:v,type:"text"},ue(n,"content_block_start",{type:"content_block_start",index:v,content_block:{type:"text",text:""}})}ue(n,"content_block_delta",{type:"content_block_delta",index:o.index,delta:{type:"text_delta",text:y.content}})}if(Array.isArray(y.tool_calls)){u();for(let v of y.tool_calls){let C=v.index??0,A=i.get(C);if(!A){let I=a++;A={blockIndex:I,id:v.id||dt("toolu"),name:v.function?.name||"",closed:!1},i.set(C,A),ue(n,"content_block_start",{type:"content_block_start",index:I,content_block:{type:"tool_use",id:A.id,name:A.name,input:{}}})}let L=v.function?.arguments;typeof L=="string"&&L.length>0&&ue(n,"content_block_delta",{type:"content_block_delta",index:A.blockIndex,delta:{type:"input_json_delta",partial_json:L}})}}},finish(h=null){if(r)return;r=!0,u(),p();let w=nn(l||(i.size>0?"tool_calls":"stop")),y=c.completionTokens||h?.completionTokens||0,v=c.promptTokens||h?.promptTokens||0;ue(n,"message_delta",{type:"message_delta",delta:{stop_reason:w,stop_sequence:null},usage:{output_tokens:y,input_tokens:v}}),ue(n,"message_stop",{type:"message_stop"}),n.writableEnded||n.end()}}}function rn(n={}){let e=0,t=0,s=0,a=0,o=l=>{if(!(!l||typeof l!="string"))for(let c=0;c<l.length;c++){let r=l.charCodeAt(c);r>=19968&&r<=40959?e++:t++}},i=l=>{if(typeof l=="string"){o(l);return}if(Array.isArray(l))for(let c of l)c&&(typeof c=="string"?o(c):c.type==="text"||c.type==="thinking"?o(c.text||c.thinking||""):c.type==="tool_use"?(o(c.name||""),o(typeof c.input=="string"?c.input:JSON.stringify(c.input||{}))):c.type==="tool_result"?i(c.content):c.type==="image"?s+=1024:o(JSON.stringify(c)))};if(n.system&&i(n.system),Array.isArray(n.messages))for(let l of n.messages)a+=4,l?.content&&i(l.content);return Array.isArray(n.tools)&&n.tools.length>0&&o(JSON.stringify(n.tools)),Math.max(1,Math.round(e*.7+t*.28+a+s))}var Be=$(require("node:crypto"),1),ai=Be.default.randomBytes(16).toString("hex");function ln(n){if(typeof n=="string")return n;if(!Array.isArray(n))return"";let e="";for(let t of n){if(!t)continue;if(typeof t=="string"){e+=t;continue}let s=String(t.type||"").trim();if(!s||s==="text")e+=t.text||"";else{let a=Be.default.createHash("sha256").update(JSON.stringify(t)).digest("hex").slice(0,8);e+=`[${s}:${a}]`}}return e}function cn(n={},e={}){let t=e?.metadata&&typeof e.metadata=="object"?e.metadata:{};return t.conversation_id||t.conversationId||e?.conversation_id||e?.conversationId||n["x-conversation-id"]||n["x-session-id"]||e?.prompt_cache_key||""}function dn(n={},e={}){let t=e?.metadata&&typeof e.metadata=="object"?e.metadata:{};return t.conversation_id||t.conversationId||e?.conversation_id||e?.conversationId||n["x-conversation-id"]||""}function un(n={}){if((n?.metadata&&typeof n.metadata=="object"?n.metadata:{}).user_id||n?.user_id)return"";let t=Array.isArray(n?.messages)?n.messages:[];for(let s of t){if(s?.role!=="user")continue;let a=ln(s.content).trim();return a?`fb:${Be.default.createHash("sha256").update(a).digest("hex").slice(0,32)}`:""}return""}function pn(n={}){let e=Array.isArray(n?.messages)?n.messages:[];for(let t=e.length-1;t>=0;t--){if(e[t]?.role!=="user")continue;let s=ln(e[t].content);return s?`u${t}:${s}`:""}return""}function mn(n="",e=""){if(!e&&!n)return Be.default.randomBytes(16).toString("hex");let t=e&&n?`${n}:${e}`:e||n;return Be.default.createHash("sha256").update(`${ai}|${t}`).digest("hex").slice(0,32)}function hn(n=""){if(!n)return Be.default.randomUUID();let e=Be.default.createHash("sha256").update(`wb2a-uuid:${n}`).digest();e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=e.toString("hex");return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20,32)}`}var fn=$(require("node:crypto"),1);function be(n="resp"){return`${n}_${fn.default.randomBytes(10).toString("hex")}`}function ni(n){if(typeof n=="string")return n;if(!Array.isArray(n))return n?String(n):"";let e=[];for(let t of n)if(t){if(typeof t=="string")e.push({type:"text",text:t});else if(t.type==="input_text"||t.type==="output_text"||t.type==="text")e.push({type:"text",text:t.text||""});else if(t.type==="input_image"||t.type==="image_url"){let s=typeof t.image_url=="string"?t.image_url:t.image_url?.url;s&&e.push({type:"image_url",image_url:{url:s}})}}return e.length>0&&e.every(t=>t.type==="text")?e.map(t=>t.text).join(`
`):e}function gn(n={}){let e=[];if(typeof n.instructions=="string"&&n.instructions.trim()&&e.push({role:"system",content:n.instructions}),typeof n.input=="string")e.push({role:"user",content:n.input});else if(Array.isArray(n.input)){for(let s of n.input)if(s)if(s.type==="function_call")e.push({role:"assistant",content:null,tool_calls:[{id:s.call_id||s.id||be("call"),type:"function",function:{name:s.name||"",arguments:typeof s.arguments=="string"?s.arguments:JSON.stringify(s.arguments||{})}}]});else if(s.type==="function_call_output")e.push({role:"tool",tool_call_id:s.call_id||"",content:typeof s.output=="string"?s.output:JSON.stringify(s.output||"")});else{let a=s.role||"user";e.push({role:a,content:ni(s.content)})}}let t={model:n.model||"",messages:e,stream:!!n.stream};return n.max_output_tokens&&(t.max_tokens=n.max_output_tokens),typeof n.temperature=="number"&&(t.temperature=n.temperature),typeof n.top_p=="number"&&(t.top_p=n.top_p),n.reasoning?.effort&&(t.reasoning_effort=n.reasoning.effort),n.prompt_cache_key&&(t.prompt_cache_key=n.prompt_cache_key),Array.isArray(n.tools)&&n.tools.length>0&&(t.tools=n.tools.map(s=>s.function?s:{type:"function",function:{name:s.name||"",description:s.description||"",parameters:s.parameters||{type:"object",properties:{}}}})),n.tool_choice&&(t.tool_choice=n.tool_choice),t}function Bs(n,e){let s=(n?.choices?.[0]||{}).message||{},a=n?.usage||{},o=[];s.reasoning_content&&o.push({id:be("rs"),type:"reasoning",summary:[{type:"summary_text",text:s.reasoning_content}]});let i=s.content||"";if((i||!Array.isArray(s.tool_calls)||s.tool_calls.length===0)&&o.push({id:be("msg"),type:"message",status:"completed",role:"assistant",content:[{type:"output_text",text:i,annotations:[]}]}),Array.isArray(s.tool_calls))for(let l of s.tool_calls)o.push({id:be("fc"),type:"function_call",status:"completed",call_id:l.id||be("call"),name:l.function?.name||"",arguments:l.function?.arguments||"{}"});return{id:be("resp"),object:"response",created_at:Math.floor(Date.now()/1e3),status:"completed",model:e||n?.model||"workbuddy",output:o,output_text:i,usage:{input_tokens:a.prompt_tokens||0,output_tokens:a.completion_tokens||0,total_tokens:(a.prompt_tokens||0)+(a.completion_tokens||0)}}}function pe(n,e,t){!n||n.writableEnded||(n.write(`event: ${e}
data: ${JSON.stringify({type:e,...t})}

`),n.flush&&n.flush())}function bn(n,e){Ne(n);let t=be("resp"),s=be("msg"),a=Math.floor(Date.now()/1e3),o=!1,i="",l="",c=new Map,r={promptTokens:0,completionTokens:0},d=!1;pe(n,"response.created",{response:{id:t,object:"response",created_at:a,status:"in_progress",model:e||"workbuddy",output:[]}});let u=()=>{o||(o=!0,pe(n,"response.output_item.added",{output_index:0,item:{id:s,type:"message",status:"in_progress",role:"assistant",content:[]}}),pe(n,"response.content_part.added",{item_id:s,output_index:0,content_index:0,part:{type:"output_text",text:"",annotations:[]}}))};return{pushOpenAIEvent(p){if(!p||d)return;if(p.usage){let w=Number(p.usage.prompt_tokens||0),y=Number(p.usage.completion_tokens||0);w>0&&(r.promptTokens=Math.max(r.promptTokens,w)),y>0&&(r.completionTokens=Math.max(r.completionTokens,y))}let h=p.choices?.[0]?.delta||{};if(typeof h.reasoning_content=="string"&&h.reasoning_content.length>0&&(l+=h.reasoning_content,pe(n,"response.reasoning_summary_text.delta",{delta:h.reasoning_content})),typeof h.content=="string"&&h.content.length>0&&(u(),i+=h.content,pe(n,"response.output_text.delta",{item_id:s,output_index:0,content_index:0,delta:h.content})),Array.isArray(h.tool_calls))for(let w of h.tool_calls){let y=w.index??0,v=c.get(y);v||(v={itemId:be("fc"),callId:w.id||be("call"),name:w.function?.name||"",arguments:"",outputIndex:y+(o?1:0)},c.set(y,v),pe(n,"response.output_item.added",{output_index:v.outputIndex,item:{id:v.itemId,type:"function_call",status:"in_progress",call_id:v.callId,name:v.name,arguments:""}}));let C=w.function?.arguments;typeof C=="string"&&C.length>0&&(v.arguments+=C,pe(n,"response.function_call_arguments.delta",{item_id:v.itemId,output_index:v.outputIndex,delta:C}))}},finish(p=null){if(d)return;d=!0;let h=[];if(l&&h.push({id:be("rs"),type:"reasoning",summary:[{type:"summary_text",text:l}]}),o){pe(n,"response.output_text.done",{item_id:s,output_index:0,content_index:0,text:i});let v={id:s,type:"message",status:"completed",role:"assistant",content:[{type:"output_text",text:i,annotations:[]}]};pe(n,"response.output_item.done",{output_index:0,item:v}),h.push(v)}for(let v of c.values()){let C={id:v.itemId,type:"function_call",status:"completed",call_id:v.callId,name:v.name,arguments:v.arguments||"{}"};pe(n,"response.function_call_arguments.done",{item_id:v.itemId,output_index:v.outputIndex,arguments:C.arguments}),pe(n,"response.output_item.done",{output_index:v.outputIndex,item:C}),h.push(C)}let w=r.promptTokens||p?.promptTokens||0,y=r.completionTokens||p?.completionTokens||0;pe(n,"response.completed",{response:{id:t,object:"response",created_at:a,status:"completed",model:e||"workbuddy",output:h,output_text:i,usage:{input_tokens:w,output_tokens:y,total_tokens:w+y}}}),n.writableEnded||n.end()}}}var Te=$(require("node:net"),1),yn=$(require("node:os"),1);function $e(n=""){let e=String(n||"").trim();if(!e)return"";e.startsWith("[")&&e.includes("]")?e=e.slice(1,e.indexOf("]")):e.includes(":")&&e.includes(".")&&e.lastIndexOf(":")>e.lastIndexOf(".")&&(e=e.slice(0,e.lastIndexOf(":")));let t=e.indexOf("%");if(t!==-1&&(e=e.slice(0,t)),e.toLowerCase().startsWith("::ffff:")){let s=e.slice(7);if(Te.default.isIPv4(s))return s}return e}function Ps(n){let e=n.split(".").map(Number);return e.length!==4||e.some(t=>!Number.isInteger(t)||t<0||t>255)?null:BigInt(e[0])<<24n|BigInt(e[1])<<16n|BigInt(e[2])<<8n|BigInt(e[3])}function Ls(n){let e=n.toLowerCase();if(e.includes("::")){let a=e.split("::");if(a.length>2)return null;let o=a[0]?a[0].split(":"):[],i=a[1]?a[1].split(":"):[],l=8-(o.length+i.length);if(l<0)return null;e=[...o,...Array(l).fill("0"),...i].join(":")}let t=e.split(":");if(t.length!==8)return null;let s=0n;for(let a of t){if(!/^[0-9a-f]{1,4}$/.test(a))return null;s=s<<16n|BigInt(parseInt(a,16))}return s}function Ds(n){let e=$e(n);return e?e==="::1"?!0:Te.default.isIPv4(e)?e.startsWith("127."):!1:!1}function oi(n){let e=$e(n);if(!e)return!1;if(Ds(e))return!0;if(Te.default.isIPv4(e)){let[s,a]=e.split(".").map(Number);return s===10||s===172&&a>=16&&a<=31||s===192&&a===168||s===169&&a===254}let t=e.toLowerCase();return t.startsWith("fc")||t.startsWith("fd")||t.startsWith("fe80:")}function ii(n){let e=String(n||"").trim();if(!e)return null;if(!e.includes("/")){let p=$e(e),h=Te.default.isIP(p);if(!h)throw new Error(`\u65E0\u6548\u7684 IP \u5730\u5740: ${e}`);let w=h===4?32:128,y=h===4?Ps(p):Ls(p);return{raw:p,version:h,bits:w,netVal:y,mask:(1n<<BigInt(w))-1n}}let[t,s]=e.split("/"),a=$e(t),o=Te.default.isIP(a),i=Number(s),l=o===4?32:128;if(!o||!Number.isInteger(i)||i<0||i>l)throw new Error(`\u65E0\u6548\u7684 CIDR \u7F51\u6BB5: ${e}`);let c=o===4?Ps(a):Ls(a),r=BigInt(l-i),d=(1n<<BigInt(l))-1n,u=i===0?0n:d^(1n<<r)-1n;return{raw:`${a}/${i}`,version:o,bits:i,netVal:c&u,mask:u}}function Os(n=[]){let e=[];for(let o of n)for(let i of String(o||"").split(/[\s,;]+/)){let l=i.trim();l&&e.push(l)}let t=[],s=[],a=new Set;for(let o of e){let i=ii(o);i&&!a.has(i.raw)&&(a.add(i.raw),t.push(i),s.push(i.raw))}return{parsed:t,normalized:s}}function ut(n){let e=$e(n?.socket?.remoteAddress||"");if((Ds(e)||oi(e))&&n?.headers){let s=String(n.headers["x-forwarded-for"]||"");if(s)for(let o of s.split(",")){let i=$e(o);if(Te.default.isIP(i))return i}let a=$e(n.headers["x-real-ip"]||"");if(Te.default.isIP(a))return a}return e||"127.0.0.1"}function Ns(){let n=yn.default.networkInterfaces(),e=[],t=[];for(let s of Object.values(n))if(Array.isArray(s))for(let a of s)!a||a.internal||(a.family==="IPv4"?e.push(a.address):a.family==="IPv6"&&!a.address.toLowerCase().startsWith("fe80:")&&t.push(a.address));return[...new Set([...e.sort(),...t.sort()])]}function kn(n,e={}){let t=ut(n);if(!e||!e.enabled)return{allowed:!0,clientIP:t};if(e.allowLocalhost!==!1&&Ds(t))return{allowed:!0,clientIP:t};let s=Te.default.isIP(t);if(!s)return{allowed:!1,clientIP:t};let a=s===4?Ps(t):Ls(t);if(a===null)return{allowed:!1,clientIP:t};try{let{parsed:o}=Os(e.allowedIPs||[]);for(let i of o)if(i.version===s&&(a&i.mask)===i.netVal)return{allowed:!0,clientIP:t}}catch{}return{allowed:!1,clientIP:t}}var tt=$(require("node:fs"),1),Hs=$(require("node:path"),1),xn=$(require("node:os"),1),Us=$(require("node:crypto"),1),$s="wb2a_session",ri=10080*60*1e3;function Ae(n=16){return Us.default.randomBytes(n).toString("hex")}function $t(){return`sk-wb2a-${Ae(20)}`}function pt(n,e){return Us.default.createHash("sha256").update(`${e}:${n}`).digest("hex")}function et(){return new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10)}function wn(n){let e=String(n?.headers?.cookie||""),t={};for(let s of e.split(";")){let a=s.indexOf("=");if(a===-1)continue;let o=s.slice(0,a).trim(),i=s.slice(a+1).trim();if(o)try{t[o]=decodeURIComponent(i)}catch{t[o]=i}}return t}function Se(n){let e=String(n||"").trim().toLowerCase();return e==="free_only"||e==="free"||e==="free_and_custom"||e==="restricted"?"free_only":e==="custom"||e==="whitelist"||e==="allowlist"||e==="selected"?"custom":"all"}function Ht(n){let e=Array.isArray(n)?n:String(n||"").split(/[\n,，]+/).map(a=>a.trim()),t=[],s=new Set;for(let a of e){let o=String(a||"").trim();if(!o)continue;let i=o.toLowerCase();s.has(i)||(s.add(i),t.push(o))}return t}function re(n){let e=String(n||"").trim(),t=e.toLowerCase();for(let s of["global:","cn:","solo:","trae:"])if(t.startsWith(s))return e.slice(s.length);return e}function li(n,e){let t=String(n||"").trim().toLowerCase(),s=String(e||"").trim().toLowerCase();if(!t||!s)return!1;if(t==="*")return!0;let a=t.includes(":");if(t.endsWith("*")){let o=t.slice(0,-1);return s.startsWith(o)?!0:a?!1:re(s).toLowerCase().startsWith(o)}return t===s?!0:a?!1:re(s).toLowerCase()===t}function ie(n,e){return!Array.isArray(n)||n.length===0?!1:n.some(t=>li(t,e))}var He=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||Hs.default.join(xn.default.homedir(),".dsh"),this.configStore=e.configStore||null,this.filePath=Hs.default.join(this.dshHome,".workbuddy2api-users.json"),this.users=new Map,this.byApiKey=new Map,this.sessions=new Map,this.rpmBuckets=new Map,this.loginFailures=new Map,this._load()}_load(){try{if(tt.default.existsSync(this.filePath)){let e=JSON.parse(tt.default.readFileSync(this.filePath,"utf8")),t=Array.isArray(e?.users)?e.users:[];for(let s of t){if(!s?.username)continue;let a=this._normalizeUser(s);this.users.set(a.username,a),a.apiKey&&this.byApiKey.set(a.apiKey,a)}}}catch{}this.users.has("admin")||this._initDefaultAdmin()}_normalizeUser(e){let t=e.role==="admin"?"admin":"user";return{id:e.id||`u_${Ae(6)}`,username:String(e.username).trim().toLowerCase(),passwordHash:e.passwordHash||"",salt:e.salt||Ae(16),role:t,apiKey:e.apiKey||$t(),disabled:!!e.disabled,createdAt:e.createdAt||new Date().toISOString(),dailyCreditLimit:Math.max(0,Number(e.dailyCreditLimit||0)||0),usedCreditToday:Math.max(0,Number(e.usedCreditToday||0)||0),lastCreditDay:e.lastCreditDay||et(),rpm:Math.max(0,Number(e.rpm||0)||0),modelScope:t==="admin"?"all":Se(e.modelScope||e.model_scope),allowedModels:t==="admin"?[]:Ht(e.allowedModels||e.allowed_models),apiOnly:t==="admin"?!1:!!(e.apiOnly||e.api_only)}}_initDefaultAdmin(){let e=this.configStore?this.configStore.getAll():{},t=Ae(16),s=e.webPassword||"",a={id:"u_admin",username:"admin",passwordHash:s?pt(s,t):"",salt:t,role:"admin",apiKey:e.apiKey||$t(),disabled:!1,createdAt:new Date().toISOString(),dailyCreditLimit:0,usedCreditToday:0,lastCreditDay:et(),rpm:0};this.users.set("admin",a),this.byApiKey.set(a.apiKey,a),this._save()}_save(){try{tt.default.existsSync(this.dshHome)||tt.default.mkdirSync(this.dshHome,{recursive:!0});let e={users:[...this.users.values()]};tt.default.writeFileSync(this.filePath,JSON.stringify(e,null,2),{mode:384})}catch{}}hasWebPassword(){let e=this.configStore?.get("webPassword"),t=this.users.get("admin");return!!(e&&e.length>0||t?.passwordHash)}setAdminPassword(e=""){let t=this.users.get("admin")||this._normalizeUser({username:"admin",role:"admin",id:"u_admin"});return e?(t.salt=Ae(16),t.passwordHash=pt(e,t.salt)):t.passwordHash="",this.users.set("admin",t),this.configStore&&this.configStore.update({webPassword:e}),this._save(),{hasPassword:!!e}}listUsers(){let e=et();return[...this.users.values()].map(t=>{let s=t.lastCreditDay===e?t.usedCreditToday:0;return{id:t.id,username:t.username,role:t.role,apiKey:t.apiKey,disabled:t.disabled,createdAt:t.createdAt,dailyCreditLimit:t.dailyCreditLimit,usedCreditToday:Number(s.toFixed(2)),rpm:t.rpm,modelScope:t.role==="admin"?"all":Se(t.modelScope),allowedModels:t.role==="admin"?[]:Ht(t.allowedModels),apiOnly:t.role==="admin"?!1:!!t.apiOnly}})}authenticate(e,t,s="127.0.0.1"){let a=Date.now(),o=this.loginFailures.get(s);if(o&&o.lockedUntil>a){let p=Math.ceil((o.lockedUntil-a)/1e3);throw new Error(`\u5C1D\u8BD5\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7 ${p} \u79D2\u540E\u518D\u8BD5`)}let i=String(e||"").trim().toLowerCase(),l=this.users.get(i);if(!l)throw this._recordLoginFail(s),new Error("\u7528\u6237\u540D\u6216\u5BC6\u7801\u9519\u8BEF");if(l.disabled)throw new Error("\u8D26\u53F7\u5DF2\u88AB\u7BA1\u7406\u5458\u7981\u7528");if(l.apiOnly)throw new Error("\u8BE5\u5BC6\u94A5\u4EC5\u9650 API \u8C03\u7528\uFF0C\u7981\u6B62\u767B\u5F55 Web \u63A7\u5236\u53F0");let c=this.configStore?.get("webPassword")||"",d=i==="admin"&&!l.passwordHash&&!c;if(d||(i==="admin"&&c&&t===c?d=!0:l.passwordHash&&(d=pt(t||"",l.salt)===l.passwordHash)),!d)throw this._recordLoginFail(s),new Error("\u7528\u6237\u540D\u6216\u5BC6\u7801\u9519\u8BEF");this.loginFailures.delete(s);let u=Ae(24);if(this.sessions.set(u,{username:l.username,userId:l.id,role:l.role,expiresAt:a+ri}),this.sessions.size>1e3)for(let[p,h]of this.sessions.entries())h.expiresAt<a&&this.sessions.delete(p);return{token:u,user:this._sanitizeUser(l)}}_recordLoginFail(e){let t=Date.now(),s=this.loginFailures.get(e)||{count:0,lockedUntil:0};s.count+=1,s.count>=6&&(s.lockedUntil=t+300*1e3,s.count=0),this.loginFailures.set(e,s)}_sanitizeUser(e){let t=et();return{id:e.id,username:e.username,role:e.role,apiKey:e.apiKey,disabled:e.disabled,dailyCreditLimit:e.dailyCreditLimit,usedCreditToday:e.lastCreditDay===t?e.usedCreditToday:0,rpm:e.rpm,modelScope:e.role==="admin"?"all":Se(e.modelScope),allowedModels:e.role==="admin"?[]:Ht(e.allowedModels),apiOnly:e.role==="admin"?!1:!!e.apiOnly}}getSessionUser(e){let s=wn(e)[$s]||e?.headers?.["x-session-token"]||"";if(!s)return null;let a=this.sessions.get(s);if(!a)return null;if(a.expiresAt<Date.now())return this.sessions.delete(s),null;let o=this.users.get(a.username);return!o||o.disabled?null:this._sanitizeUser(o)}logout(e){let s=wn(e)[$s]||e?.headers?.["x-session-token"]||"";s&&this.sessions.delete(s)}checkWebAuth(e){if(!this.hasWebPassword()){let s=this.users.get("admin");return{ok:!0,user:s?this._sanitizeUser(s):{id:"u_admin",username:"admin",role:"admin"}}}let t=this.getSessionUser(e);return t?{ok:!0,user:t}:{ok:!1,user:null}}createUser({username:e,password:t,role:s="user",dailyCreditLimit:a=0,rpm:o=0,modelScope:i="all",model_scope:l,allowedModels:c=[],allowed_models:r,apiOnly:d=!1,api_only:u}){let p=String(e||"").trim().toLowerCase();if(!p||p.length<2||!/^[a-z0-9_.-]+$/.test(p))throw new Error("\u7528\u6237\u540D\u683C\u5F0F\u975E\u6CD5 (\u4EC5\u9650 2 \u4F4D\u4EE5\u4E0A\u5B57\u6BCD/\u6570\u5B57/._-)");if(this.users.has(p))throw new Error(`\u7528\u6237\u540D ${p} \u5DF2\u5B58\u5728`);if(!t||String(t).length<4)throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11 4 \u4F4D");let h=s==="admin"?"admin":"user",w=Se(i||l),y=!!(d??u);if(h==="admin"&&w!=="all")throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u9ED8\u8BA4\u62E5\u6709\u5168\u90E8\u6A21\u578B\u6743\u9650\uFF0C\u4E0D\u80FD\u9650\u5236\u6A21\u578B\u8303\u56F4");if(h==="admin"&&y)throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u4E0D\u80FD\u8BBE\u4E3A\u7EAF API \u7981\u6B62\u767B\u5F55\u6A21\u5F0F");let v=Ae(16),C=this._normalizeUser({id:`u_${Ae(6)}`,username:p,passwordHash:pt(t,v),salt:v,role:h,apiKey:$t(),dailyCreditLimit:a,rpm:o,modelScope:h==="admin"?"all":w,allowedModels:h==="admin"?[]:c?.length?c:r,apiOnly:h==="admin"?!1:y});return this.users.set(p,C),this.byApiKey.set(C.apiKey,C),this._save(),this._sanitizeUser(C)}toggleUser(e,t){let s=this.users.get(String(e||"").toLowerCase());if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(s.username==="admin")throw new Error("\u4E0D\u80FD\u7981\u7528\u9ED8\u8BA4\u7BA1\u7406\u5458");return s.disabled=t!==void 0?!!t:!s.disabled,this._save(),this._sanitizeUser(s)}setUserRole(e,t){let s=this.users.get(String(e||"").toLowerCase());if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(s.username==="admin")throw new Error("\u4E0D\u80FD\u4FEE\u6539\u9ED8\u8BA4\u7BA1\u7406\u5458\u89D2\u8272");return s.role=t==="admin"?"admin":"user",this._save(),this._sanitizeUser(s)}setUserQuota(e,t,s){let a=this.users.get(String(e||"").toLowerCase());if(!a)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");return a.dailyCreditLimit=Math.max(0,Number(t||0)||0),a.rpm=Math.max(0,Number(s||0)||0),this._save(),this._sanitizeUser(a)}setUserPermissions(e,{modelScope:t,model_scope:s,allowedModels:a,allowed_models:o,apiOnly:i,api_only:l}={}){let c=this.users.get(String(e||"").toLowerCase());if(!c)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");let r=Se(t!==void 0?t:s);if(c.role==="admin"&&r!=="all")throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u9ED8\u8BA4\u62E5\u6709\u5168\u90E8\u6A21\u578B\u6743\u9650\uFF0C\u4E0D\u80FD\u9650\u5236\u6A21\u578B\u8303\u56F4");let d=i!==void 0?i:l;if(c.role==="admin"&&d)throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u4E0D\u80FD\u8BBE\u4E3A\u7EAF API \u7981\u6B62\u767B\u5F55\u6A21\u5F0F");c.modelScope=c.role==="admin"?"all":r;let u=a!==void 0?a:o;return u!==void 0&&(c.allowedModels=c.role==="admin"?[]:Ht(u)),d!==void 0&&(c.apiOnly=c.role==="admin"?!1:!!d),this._save(),this._sanitizeUser(c)}resetUserPassword(e,t){let s=this.users.get(String(e||"").toLowerCase());if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(!t||String(t).length<4)throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11 4 \u4F4D");return s.salt=Ae(16),s.passwordHash=pt(t,s.salt),this._save(),this._sanitizeUser(s)}resetUserApiKey(e){let t=this.users.get(String(e||"").toLowerCase());if(!t)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");return this.byApiKey.delete(t.apiKey),t.apiKey=$t(),this.byApiKey.set(t.apiKey,t),this._save(),this._sanitizeUser(t)}deleteUser(e){let t=String(e||"").toLowerCase(),s=this.users.get(t);if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(s.username==="admin")throw new Error("\u4E0D\u80FD\u5220\u9664\u9ED8\u8BA4\u7BA1\u7406\u5458");return this.users.delete(t),this.byApiKey.delete(s.apiKey),this._save(),!0}verifyApiRequest(e,t=""){let s=String(e||"").trim(),a=!!(t&&t.trim());if(!s)return a?{ok:!1,status:401,message:"Invalid or missing gateway API key"}:{ok:!0,user:null};if(a&&s===t.trim())return{ok:!0,user:this.users.get("admin")||null};let o=this.byApiKey.get(s);if(!o)return s.startsWith("sk-wb2a-")||this.users.size>1?{ok:!1,status:401,message:"Invalid gateway API key"}:a?{ok:!1,status:401,message:"Invalid gateway API key"}:{ok:!0,user:null};if(o.disabled)return{ok:!1,status:403,message:`User account ${o.username} is disabled`};let i=et();if(o.lastCreditDay!==i&&(o.lastCreditDay=i,o.usedCreditToday=0),o.dailyCreditLimit>0&&o.usedCreditToday>=o.dailyCreditLimit)return{ok:!1,status:429,message:`Daily credit quota exceeded (${o.usedCreditToday.toFixed(2)} / ${o.dailyCreditLimit})`};if(o.rpm>0){let l=Date.now(),c=this.rpmBuckets.get(s);if(!c||l-c.windowStart>=6e4)this.rpmBuckets.set(s,{windowStart:l,count:1});else{if(c.count>=o.rpm)return{ok:!1,status:429,message:`Rate limit exceeded (RPM ${o.rpm})`};c.count+=1}}return{ok:!0,user:o}}deductUserCredit(e,t=0){if(!e?.username||!(t>0))return;let s=this.users.get(e.username);if(!s)return;let a=et();s.lastCreditDay!==a&&(s.lastCreditDay=a,s.usedCreditToday=0),s.usedCreditToday=Number((s.usedCreditToday+t).toFixed(4)),this._save()}static get cookieName(){return $s}};async function vn(n,e,t={},s=!1,a=void 0){let i=String(t.model||"").replace(/^(cn:|global:|solo:|trae:)/i,"").trim()||(s?"hunyuan-image-v2.0-general-edit":"hunyuan-image-v3.0"),l=i.toLowerCase(),c=String(t.size||"1024x1024").trim()||"1024x1024",r=Math.max(1,Number(t.n||1)||1),d={model:i,prompt:String(t.prompt||""),size:c,n:r},u=l.startsWith("hunyuan-"),p=l.startsWith("gemini-");!u&&!p?(d.response_format=t.response_format||"b64_json",t.quality&&(d.quality=t.quality),t.style&&(d.style=t.style),t.background&&(d.background=t.background)):u&&(t.footnote!==void 0&&(d.footnote=t.footnote),t.revise!==void 0&&(d.revise=t.revise)),Array.isArray(t.image)&&t.image.length>0?d.image=t.image.length===1?t.image[0]:t.image:typeof t.image=="string"&&t.image.trim()&&(d.image=t.image.trim()),t.input_fidelity&&(d.input_fidelity=t.input_fidelity);let h=s?"/v2/images/edits":"/v2/images/generations",w=[n.getChatBase(e)],y=n.getBillingBase(e);y&&!w.includes(y)&&w.push(y);let v=n.buildHeaders(e,!0);v.Accept="application/json",v["Content-Type"]="application/json";for(let C=0;C<w.length;C++){let A=`${w[C]}${h}`,L=await fetch(A,{method:"POST",headers:v,body:JSON.stringify(d),signal:a||AbortSignal.timeout(12e4)});if(L.status===404&&C<w.length-1)continue;let I=await L.text().catch(()=>"");if(!L.ok)return{ok:!1,status:L.status,kind:n.classifyError(L.status,I),message:I||`HTTP ${L.status}`};let R={};try{R=JSON.parse(I)}catch(g){return{ok:!1,status:502,kind:n.classifyError(502,I),message:`Invalid upstream image JSON: ${g.message}`}}if(R&&typeof R.code=="number"){if(R.code!==0)return{ok:!1,status:502,kind:n.classifyError(400,R.msg||I),message:`Upstream image error (code ${R.code}): ${R.msg||"unknown"}`};let g=R.data||{},m=Array.isArray(g.data)?g.data:Array.isArray(R.data)?R.data:[];return{ok:!0,status:200,created:g.created||Math.floor(Date.now()/1e3),data:m,usage:g.usage||{}}}let M=Array.isArray(R.data)?R.data:[];return{ok:!0,status:200,created:R.created||Math.floor(Date.now()/1e3),data:M,usage:R.usage||{}}}return{ok:!1,status:404,kind:n.classifyError(404,""),message:"Upstream image endpoint not found"}}var di=new Set(["hy4flash-free","hy4free","hy4-free","hunyuan-free","hunyuan4-free","hy4","hy4free-preview","hy3","hy3free","hy3-free","hunyuan3-free","hy3-preview","hy4flash-exp1","hy4flash-exp2","hy4flash-exp3","hy4flash-exp4"]),ui=new Set(["auto-free","free","free-auto","auto_free"]),pi=new Set(["deepseek-v4.1-flash","deepseek-v4-flash","deepseek-chat","deepseek-reasoner","glm-4-flash"]),mi=new Set(["deepseek-v4.1-flash-sg"]);function _n(n){let e=String(n||"").trim().toLowerCase();if(!e)return{realm:"cn",bare:"",hasExplicitPrefix:!1};if(e.startsWith("global:"))return{realm:"global",bare:e.slice(7),hasExplicitPrefix:!0};if(e.startsWith("cn:"))return{realm:"cn",bare:e.slice(3),hasExplicitPrefix:!0};let t=re(e).toLowerCase();return t.endsWith("-sg")?{realm:"global",bare:t,hasExplicitPrefix:!1}:{realm:"cn",bare:t,hasExplicitPrefix:!1}}function Tn(n){let e=String(n||"").trim().toLowerCase();if(!e)return!1;let t=re(e).toLowerCase();return!!(di.has(t)||e.startsWith("global:")&&(t==="deepseek-v4.1-flash"||t==="quick-answer"))}function st(n){return ui.has(String(n||"").trim().toLowerCase())}function Ut(n){let e=re(n).toLowerCase();return e.startsWith("kling")||e.startsWith("keling")||e.includes("kling")||e.includes("keling")||e.includes("\u53EF\u7075")||e.includes("minimax-video")||e.includes("hailuo")||e.includes("\u6D77\u87BA")||e.endsWith("-video")||e.includes("video-v")||e.includes("video-h")}function Ft(n){let e=re(n).toLowerCase();return e.startsWith("hunyuan-image")||e.startsWith("dall-e")||e.startsWith("gpt-image")||e.includes("image-edit")||e.includes("text-to-image")}function Ue(n,e,t=25*1024*1024){return new Promise(s=>{let a=[],o=0,i=!1;n.on("data",l=>{if(!i){if(o+=l.length,o>t){i=!0,e.headersSent||(e.writeHead(413,{"Content-Type":"application/json"}),e.end(JSON.stringify({error:{message:"Request entity too large",type:"invalid_request_error"}}))),s(null);return}a.push(l)}}),n.on("end",()=>{if(i)return;let l=Buffer.concat(a).toString("utf8").trim();if(!l){s({});return}try{s(JSON.parse(l))}catch{e.headersSent||(e.writeHead(400,{"Content-Type":"application/json"}),e.end(JSON.stringify({error:{message:"Invalid JSON request body",type:"invalid_request_error"}}))),s(null)}}),n.on("error",()=>{i||(i=!0,s(null))})})}function j(n,e,t){n.writableEnded||(n.headersSent||n.writeHead(e,{"Content-Type":"application/json; charset=utf-8"}),n.end(JSON.stringify(t)))}var Wt=class{constructor(e,t,s,a={}){this.scheduler=e,this.client=t,this.ledger=s,this.configStore=a.configStore||null,this.preferredPort=a.port??this.configStore?.get("gatewayPort")??7863,this.apiKey=a.apiKey||"",this.modelAliases={...we,...a.aliases||{}},this.enabledModels=new Set(a.enabledModels||[]),this.dashboardHandler=a.dashboardHandler||null,this.portalHandler=a.portalHandler||null,this.pluginRouterHandler=a.pluginRouterHandler||null,this.userManager=a.userManager||null,this.alertManager=a.alertManager||null,this.discoveredModels=[],this.lastModelFetchAt=0,this.videoTaskAccountMap=new Map,this.observedPaidModels=new Set(Array.isArray(this.configStore?.get("observedPaidModels"))?this.configStore.get("observedPaidModels").map(o=>String(o||"").trim().toLowerCase()).filter(Boolean):[]),this.server=null,this.actualPort=null,this.startedAt=Date.now()}isPaidModelOverride(e){let t=String(e||"").trim().toLowerCase();if(!t)return!1;let{realm:s,bare:a,hasExplicitPrefix:o}=_n(t);if(s==="cn"&&pi.has(a))return!0;if(s==="global"&&mi.has(a)){let i=this.discoveredModels.find(l=>String(l.id||"").toLowerCase()===`global:${a}`);if(!i||!i.isFree)return!0}return!!(this.observedPaidModels.has(t)||this.observedPaidModels.has(`${s}:${a}`)||!o&&this.observedPaidModels.has(a))}isCatalogPaid(e){let t=String(e||"").trim().toLowerCase();if(!t)return!1;let s=this.discoveredModels.find(a=>String(a.id||"").toLowerCase()===t);return!!(s&&s.isFree===!1)}markObservedPaidModel(e,t=0){let s=String(e||"").trim().toLowerCase();if(!s||st(s))return;let a=s.startsWith("global:")||s.startsWith("cn:"),{realm:o,bare:i}=_n(s),l=a?s:`${o}:${i}`;if(l&&!this.observedPaidModels.has(l)&&(this.observedPaidModels.add(l),console.warn(`[smart-free-guard] \u68C0\u6D4B\u5230\u6A21\u578B ${l} \u5B9E\u9645\u6263\u8D39 (credit=${t})\uFF0C\u81EA\u52A8\u4ECE\u514D\u8D39\u6A21\u578B\u6E05\u5355\u964D\u7EA7\u4E3A\u6536\u8D39\u6A21\u578B`),this.configStore))try{this.configStore.update({observedPaidModels:[...this.observedPaidModels]})}catch{}}setDashboardHandler(e){this.dashboardHandler=e}setPortalHandler(e){this.portalHandler=e}setPluginRouterHandler(e){this.pluginRouterHandler=e}_getRuntimeConfig(){let e=this.configStore?this.configStore.getAll():{};return{apiKey:e.apiKey??this.apiKey??"",aliases:{...we,...this.modelAliases||{},...e.aliases||{}},modelRoutes:e.modelRoutes&&typeof e.modelRoutes=="object"?e.modelRoutes:{},autoFreeEnabled:e.autoFreeEnabled!==!1,portalAsHome:!!e.portalAsHome,enabledModels:Array.isArray(e.enabledModels)?e.enabledModels:[...this.enabledModels],freeModels:Array.isArray(e.freeModels)&&e.freeModels.length>0?e.freeModels:["global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:quick-answer","global:hy4free","cn:hy4free"],promptMode:e.promptMode||"none",promptText:e.promptText||"",streamIdleTimeoutMs:Math.max(1e4,Number(e.streamIdleTimeoutMs||9e4)),ipWhitelist:e.ipWhitelist||{enabled:!1,allowedIPs:[],allowLocalhost:!0}}}getFreeRealmsForModel(e,t=null){let s=String(e||"").trim();if(!s||/^(cn|global|solo|trae):/i.test(s))return[];let a=re(s),o=t||this.getModelCatalogMap(),i=[];for(let l of["global","cn"]){let c=o.get(`${l}:${a}`);c&&c.isFree&&!this.isPaidModelOverride(`${l}:${a}`)&&i.push(l)}return i}getModelCatalogMap(){let e=new Map;for(let t of this.getMergedModels(!0))e.set(t.id,t),t.bareId&&!e.has(t.bareId)&&e.set(t.bareId,t);return e}_extractProvidedApiKey(e,t){let s=String(e.headers.authorization||""),a=s.toLowerCase().startsWith("bearer ")?s.slice(7).trim():"",o=String(e.headers["x-api-key"]||"").trim(),i=t.searchParams.get("key")||"";return a||o||i||""}checkAuth(e,t){let{apiKey:s}=this._getRuntimeConfig(),a=this._extractProvidedApiKey(e,t);if(this.userManager){let o=this.userManager.verifyApiRequest(a,s);return e._wbUser=o.user||null,o.ok?!0:(e._authError={status:o.status||401,message:o.message},!1)}return s?a===s:!0}getFreeModelCandidates(){let{freeModels:e,modelRoutes:t}=this._getRuntimeConfig(),s=this.scheduler.store.getAll().filter(c=>!this.scheduler.isAccountUnavailable(c)),a=new Set(s.map(c=>c.auth?.realm||"cn")),o=[...Array.isArray(e)?e:[],...Array.isArray(t["auto-free"])?t["auto-free"]:[],...Array.isArray(t.free)?t.free:[],...this.discoveredModels.filter(c=>c.isFree&&!this.isPaidModelOverride(c.id)).map(c=>c.id),"global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:quick-answer","global:hy4free","cn:hy4free"],i=[],l=new Set;for(let c of o){let r=String(c||"").trim();!r||l.has(r)||this.isPaidModelOverride(r)||this.isCatalogPaid(r)||(l.add(r),i.push(r))}return this.sortCandidatesByHealth(i,a)}getPaidFallbackCandidates(){let{enabledModels:e}=this._getRuntimeConfig(),t=e.length>0?new Set(e):null,s=this.getModelCatalogMap(),a=["global:hy4flash","cn:hy4flash","cn:hunyuan-2.0-thinking","global:gpt-6-luna","global:glm-5.3-flash","cn:glm-5.3-flash","global:minimax-m3.1-flash","cn:minimax-m3.1-flash","global:deepseek-v4.1-flash-sg","cn:deepseek-v4.1-flash","cn:hy4std","global:hy4std"],o=this.discoveredModels.filter(c=>c&&!c.isFree&&c.multiplier>0&&!Ut(c.id)&&!Ft(c.id)).sort((c,r)=>Number(c.multiplier||99)-Number(r.multiplier||99)).map(c=>c.id),i=[],l=new Set;for(let c of[...a,...o]){let r=String(c||"").trim();if(!r||l.has(r))continue;let d=s.get(r);d&&d.isFree||t&&!t.has(r)&&!a.includes(r)||(l.add(r),i.push(r))}return this.sortCandidatesByHealth(i)}combineFreeAndPaidCandidates(e=[],t=[]){let s=this.scheduler.store.getAll().filter(d=>!this.scheduler.isAccountUnavailable(d)),a=d=>{let u=[],p=[];for(let h of d){if(this.scheduler.isRouteModelCooling(h)){p.push(h);continue}let w=h.startsWith("global:")?"global":h.startsWith("cn:")?"cn":null,y=h.replace(/^(cn:|global:|solo:|trae:)/i,"");s.some(C=>{let A=C.auth?.realm==="global"?"global":"cn";return w&&A!==w?!1:!this.scheduler.isCoolingDown(C.account.uid,y)})?u.push(h):p.push(h)}return{healthy:u,rest:p}},o=a(e),i=a(t),l=[...o.healthy,...i.healthy,...o.rest,...i.rest],c=[],r=new Set;for(let d of l)d&&!r.has(d)&&(r.add(d),c.push(d));return c}sortCandidatesByHealth(e=[],t=null){let s=[],a=[],o=[],i=this.scheduler.store.getAll().filter(c=>!this.scheduler.isAccountUnavailable(c)),l=t||new Set(i.map(c=>c.auth?.realm||"cn"));for(let c of e){if(this.scheduler.isRouteModelCooling(c)){o.push(c);continue}let r=c.startsWith("global:")?"global":c.startsWith("cn:")?"cn":null,d=c.replace(/^(cn:|global:|solo:|trae:)/i,"");i.some(p=>{let h=p.auth?.realm||"cn";return r&&h!==r?!1:!this.scheduler.isCoolingDown(p.account.uid,d)})?s.push(c):!r||l.size===0||l.has(r)?a.push(c):o.push(c)}return[...s,...a,...o]}resolveModelCandidates(e,t={}){let{aliases:s,modelRoutes:a}=this._getRuntimeConfig(),o=t.allowPaidFallback!==!1,i=String(e||"auto-free").trim()||"auto-free",l=new Set;for(;s[i]&&!l.has(i);)l.add(i),i=s[i];let c=i.toLowerCase();if(c==="auto-free"||c==="free"||c==="auto"||c==="default-model"){let d=this.getFreeModelCandidates(),u=d.length>0?d:["global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:hy4free","cn:hy4free"];return o?this.combineFreeAndPaidCandidates(u,this.getPaidFallbackCandidates()):u}if(Array.isArray(a[i])&&a[i].length>0)return this.sortCandidatesByHealth([...a[i]]);let r=i.replace(/^(cn:|global:)/i,"").toLowerCase();if(["hy4free","hy4-free","hunyuan-free","hunyuan4-free"].includes(r)){let d=i.startsWith("cn:")?["cn:hy4free","cn:hy4flash-free","cn:hy4flash-exp1","cn:hy4flash-exp2","cn:hy4flash-exp3","global:hy4free"]:["global:hy4free","global:hy4flash-free","cn:hy4free","cn:hy4flash-free","cn:hy4flash-exp1","cn:hy4flash-exp2"];return this.sortCandidatesByHealth(d)}return i.toLowerCase()==="deepseek-v4.1-flash"?o?this.combineFreeAndPaidCandidates(["global:deepseek-v4.1-flash"],["global:deepseek-v4.1-flash-sg","cn:deepseek-v4.1-flash"]):["global:deepseek-v4.1-flash"]:[i]}resolveModel(e){return this.resolveModelCandidates(e)[0]||"global:hy4free"}applyPromptMode(e){if(!Array.isArray(e.messages))return;let{promptMode:t,promptText:s}=this._getRuntimeConfig();if((t==="none"||t==="passthrough"||t==="append")&&this.scheduler.degradeGate?.active()){let a=e.messages.filter(o=>o?.role!=="system"&&o?.role!=="developer");e.messages=[{role:"system",content:Lt},...a];return}if(!(!t||t==="none"||t==="passthrough"||!s)){if(t==="replace"||t==="custom"){let a=e.messages.filter(o=>o?.role!=="system"&&o?.role!=="developer");e.messages=[{role:"system",content:s},...a];return}if(t==="append"){let a=0;for(;a<e.messages.length;){let i=String(e.messages[a]?.role||"").toLowerCase();if(i!=="system"&&i!=="developer")break;a++}let o=[...e.messages];o.splice(a,0,{role:"system",content:s}),e.messages=o}}}async refreshDiscoveredModels(){let e=this.scheduler.store.getAll().filter(i=>!i.disabled),t=e.find(i=>i.auth?.realm!=="global"),s=e.find(i=>i.auth?.realm==="global"),a=[t,s].filter(Boolean);if(a.length===0)return this.getMergedModels(!0);let o=new Map;for(let i of a)try{let l=await this.client.fetchModels(i);for(let c of l)c?.id&&!o.has(c.id)&&o.set(c.id,c)}catch(l){console.warn(`[loopback] \u52A8\u6001\u62C9\u53D6 ${i.auth?.realm} \u6A21\u578B\u76EE\u5F55\u5931\u8D25:`,l.message)}return o.size>0&&(this.discoveredModels=[...o.values()],this.lastModelFetchAt=Date.now()),this.getMergedModels(!0)}getMergedModels(e=!1){let{enabledModels:t}=this._getRuntimeConfig(),s=t.length>0?new Set(t):null,a=new Map;for(let i of xa)a.set(i.id,{...i,source:"static"});for(let i of this.discoveredModels){let l=a.get(i.id);l?a.set(i.id,{...l,name:i.name||l.name,description:i.description||l.description,credits:i.credits||l.credits,rate:i.rate&&i.rate!=="-"?i.rate:l.rate,multiplier:i.multiplier??l.multiplier,isFree:i.isFree??l.isFree,badge:i.badge||l.badge,vendor:i.vendor||l.vendor,tags:i.tags?.length?i.tags:l.tags,supportsImages:i.supportsImages??l.supportsImages,supportsReasoning:i.supportsReasoning??l.supportsReasoning,supportsToolCall:i.supportsToolCall??l.supportsToolCall,onlyReasoning:i.onlyReasoning??l.onlyReasoning,supportedEfforts:i.supportedEfforts?.length?i.supportedEfforts:l.supportedEfforts,defaultEffort:i.defaultEffort||l.defaultEffort,contextWindow:i.contextWindow||l.contextWindow,maxTokens:i.maxTokens||l.maxTokens,source:"upstream"}):a.set(i.id,{...i,badge:i.badge||"\u65B0\u53D1\u73B0",source:"discovered"})}let o=[...a.values()];return!e&&s&&(o=o.filter(i=>s.has(i.id))),o.map(i=>this.isPaidModelOverride(i.id)&&i.isFree?{...i,isFree:!1,credits:i.credits&&!/^x?0(\.0+)?$/i.test(String(i.credits).trim())?i.credits:"paid",rate:i.rate&&!/^x?0(\.0+)?$/i.test(String(i.rate).trim())?i.rate:"\u6536\u8D39"}:i)}getModelsList(e=!1,t=!1){let{aliases:s,modelRoutes:a,autoFreeEnabled:o}=this._getRuntimeConfig(),i=(r,d=null)=>{let u=d||r.id,p=r.rate&&r.rate!=="-"&&r.rate!=="\u89C6\u9891"?`[${r.rate} credit] `:"";return{id:u,object:"model",created:1726e6,owned_by:r.source==="discovered"||r.source==="upstream"?"workbuddy-upstream":"workbuddy2api",permission:[],root:r.id,parent:d?r.id:null,name:r.name,description:`${p}${r.description||r.name||""}`.trim(),credits:r.credits||r.rate||"",multiplier:r.multiplier??null,is_free:!!r.isFree,billing_rate:r.rate||"-",badge:r.badge||null,vendor:r.vendor||"",tags:r.tags||[],realm:r.realm,context_length:r.contextWindow,max_output_tokens:r.maxTokens,max_tokens:r.maxTokens,multimodal:r.supportsImages,supports_images:!!r.supportsImages,supports_reasoning:!!r.supportsReasoning,supports_tool_call:!!(r.supportsToolCall??!0),only_reasoning:!!r.onlyReasoning,supported_efforts:r.supportedEfforts||[],reasoning_supported_efforts:r.supportedEfforts||[],reasoning_default_effort:r.defaultEffort||"",...typeof r.canDisableThinking=="boolean"?{can_disable_thinking:r.canDisableThinking}:{},source:r.source}},l=this.getMergedModels(e),c=l.map(r=>i(r));if(t){let r=new Set(c.map(d=>d.id));for(let d of l)d.bareId&&!r.has(d.bareId)&&(r.add(d.bareId),c.push(i(d,d.bareId)))}if(o){let d=`[x0.00 credit] \u667A\u80FD\u514D\u8D39\u6A21\u578B\u81EA\u52A8\u8DEF\u7531\u6C60 (\u4F18\u5148: ${this.getFreeModelCandidates().slice(0,5).join(" -> ")})`;for(let u of["auto-free","free"])c.some(p=>p.id===u)||c.push({id:u,name:u==="auto-free"?"Auto Free (\u667A\u80FD\u514D\u8D39\u6A21\u578B\u8DEF\u7531\u6C60)":"Free (\u667A\u80FD\u514D\u8D39\u8DEF\u7531\u522B\u540D)",description:d,object:"model",created:17536e5,owned_by:"system",credits:"x0.00",multiplier:0,is_free:!0,billing_rate:"x0.00",context_length:131072,max_output_tokens:16384,supports_reasoning:!0,supports_tool_call:!0})}for(let[r,d]of Object.entries(a))r==="auto-free"||r==="free"||!Array.isArray(d)||d.length===0||c.some(u=>u.id===r)||c.push({id:r,name:`${r} (\u81EA\u5B9A\u4E49\u6A21\u578B\u6545\u969C\u8F6C\u79FB\u7EC4)`,description:`\u6545\u969C\u8F6C\u79FB\u961F\u5217: ${d.join(" -> ")}`,object:"model",created:17536e5,owned_by:"workbuddy2api-route",supports_tool_call:!0});for(let[r,d]of Object.entries(s))c.some(u=>u.id===r)||c.push({id:r,object:"model",created:1726e6,owned_by:"workbuddy2api-alias",permission:[],root:d,parent:d});return c}_isUserRestricted(e){if(!e||e.role==="admin")return!1;let t=Se(e.modelScope);return t==="free_only"||t==="custom"}_isFreeImplicitlyAllowed(e){return!e||e.role==="admin"?!0:Se(e.modelScope)==="free_only"}_isConcreteCandidateFree(e,t=null){let s=String(e||"").trim();if(!s||this.isPaidModelOverride(s)||this.isCatalogPaid(s))return!1;if(Tn(s))return!0;let a=t||this.getModelCatalogMap(),o=re(s),i=a.get(s)||a.get(o);return!!(i&&i.isFree)}_isConcreteCandidateAllowed(e,t,s=null){if(!this._isUserRestricted(e))return!0;let a=String(t||"").trim();return a?ie(e.allowedModels,a)?!0:!this._isFreeImplicitlyAllowed(e)||Ut(a)||Ft(a)||re(a).toLowerCase()==="dsh"||re(a).toLowerCase()==="deepseek-harness"?!1:this._isConcreteCandidateFree(a,s):!1}isUserModelAllowed(e,t,s=null){if(!this._isUserRestricted(e))return!0;let a=String(t||"").trim();if(!a)return!1;if(ie(e.allowedModels,a))return st(a)?this.filterAllowedCandidates(e,a,this.getFreeModelCandidates(),s).length>0:!0;if(st(a))return this._isFreeImplicitlyAllowed(e)?this.filterAllowedCandidates(e,a,this.getFreeModelCandidates(),s).length>0:!1;if(this._isFreeImplicitlyAllowed(e)&&!this.isPaidModelOverride(a)&&Tn(a))return!0;let o=re(a).toLowerCase();if(Ut(a)||Ft(a)||o==="dsh"||o==="deepseek-harness")return!1;let{aliases:i,modelRoutes:l}=this._getRuntimeConfig(),c=a,r=new Set;for(;i[c]&&!r.has(c);)r.add(c),c=i[c];return ie(e.allowedModels,c)?!0:Array.isArray(l[c])&&l[c].length>0?this.filterAllowedCandidates(e,a,l[c],s).length>0:this._isFreeImplicitlyAllowed(e)&&this._isConcreteCandidateFree(c,s)}filterAllowedCandidates(e,t,s=[],a=null){if(!this._isUserRestricted(e))return s;let o=ie(e.allowedModels,t),i=[],l=new Set;for(let c of s){let r=String(c||"").trim();if(!r||l.has(r))continue;let d=this._isConcreteCandidateAllowed(e,r,a);if(!d&&o){let u=String(t||"").trim().toLowerCase();(!st(t)&&u!==""&&u!=="auto"&&u!=="default-model"||this._isConcreteCandidateFree(r,a))&&(d=!0)}d&&(l.add(r),i.push(r))}return i}isModelUnusableForPool(e){let t=String(e||"").trim();if(!t||st(t))return!1;let s=t.toLowerCase(),a="",o=t;s.startsWith("global:")?(a="global",o=t.slice(7)):s.startsWith("cn:")&&(a="cn",o=t.slice(3));let i=this.scheduler?.store?.getAll?.()||[];if(i.length===0)return!1;let l=Date.now(),c=0,r=0;for(let d of i){if(d.disabled||d.manualDisabled)continue;let u=d.auth?.realm==="global"?"global":"cn";if(a&&u!==a)continue;c++;let p=this.scheduler?.modelBreakers?.get(`${d.account.uid}::${o}`);if(p&&p.cooldownUntil>l){let h=String(p.reason||p.kind||"").toLowerCase();(h.includes("11102")||h.includes("not available")||h.includes("not supported")||h.includes("not_found"))&&r++}}return c===0||r>=c}isModelEntryAllowedForUser(e,t,s=null){if(!this._isUserRestricted(e))return!0;let a=String(t?.id||"").trim();return!a||this.isModelUnusableForPool(a)?!1:Ut(a)||Ft(a)||re(a).toLowerCase()==="dsh"?ie(e.allowedModels,a):t?.owned_by==="workbuddy2api-alias"||t?.owned_by==="workbuddy2api-route"?ie(e.allowedModels,a):this._isFreeImplicitlyAllowed(e)&&t?.is_free?!0:this.isUserModelAllowed(e,a,s)}getPublicStatusSnapshot(){let e=this.scheduler.store.getAll(),t=this.scheduler.getCountsDetailed(),s=this.scheduler.getCountsDetailed("cn"),a=this.scheduler.getCountsDetailed("global"),o=this.ledger.getStats(this.getModelCatalogMap()),i=0;for(let l of e){let c=typeof l.balance?.remain=="number"?l.balance.remain:typeof l.remainCredits=="number"?l.remainCredits:0;i+=c}return{status:t.healthy>0?"ok":"degraded",service:"dsh-workbuddy2api",version:te,port:this.actualPort||this.preferredPort,total:t.total,healthy:t.healthy,cooling:t.cooling,disabled:t.disabled,manual_disabled:t.manualDisabled,in_flight_full:t.inFlightFull,remain:i,realm_totals:{cn:s,global:a},sticky_sessions:this.scheduler.stickyMap.size,discoveredModels:this.discoveredModels.length,waf_ip_blocked:this.scheduler.wafIPGate.active(),degrade_active:this.scheduler.degradeGate.active(),today:o.today,uptimeSec:Math.floor((Date.now()-this.startedAt)/1e3)}}getStatusPayload(){let e=this.getPublicStatusSnapshot(),t=this.scheduler.store.getAll().map(s=>{let a=this.scheduler.getAccountDiagnostics(s.account.uid);return{uid:s.account.uid,nickname:s.account.nickname,realm:s.auth?.realm||"cn",...a}});return{...e,accounts:t,active:this.scheduler.store.activeUid}}async start(){return this.server=An.default.createServer(async(e,t)=>{if(t.setHeader("Access-Control-Allow-Origin","*"),t.setHeader("Access-Control-Allow-Methods","GET, POST, PUT, PATCH, DELETE, OPTIONS"),t.setHeader("Access-Control-Allow-Headers","*"),e.method==="OPTIONS"){t.writeHead(200),t.end();return}let s=new URL(e.url,`http://${e.headers.host||"127.0.0.1"}`),a=s.pathname;try{let o=this._getRuntimeConfig(),i=kn(e,o.ipWhitelist);if(!i.allowed){j(t,403,{error:{message:`Access denied by IP whitelist (client: ${i.clientIP})`,type:"access_denied",code:"ip_not_allowed"}});return}if(e.method==="GET"&&(a==="/ui/public/status"||a==="/plugins/dsh-workbuddy2api/public/status")){j(t,200,{ok:!0,...this.getPublicStatusSnapshot(),models:this.getModelsList(!1,!1).slice(0,80)});return}if(e.method==="GET"&&(a==="/portal"||a==="/"&&o.portalAsHome)&&typeof this.portalHandler=="function"&&s.searchParams.get("format")!=="json"&&await this.portalHandler(e,t,a,s)||e.method==="GET"&&(a==="/"||a==="/console"||a==="/dashboard")&&typeof this.dashboardHandler=="function"&&s.searchParams.get("format")!=="json"&&await this.dashboardHandler(e,t,a,s)||a.startsWith("/plugins/dsh-workbuddy2api/")&&typeof this.pluginRouterHandler=="function"&&await this.pluginRouterHandler(e,t,a,s))return;if(e.method==="GET"&&(a==="/health"||a==="/")){let u=this.scheduler.store.getAll();j(t,200,{status:"ok",service:"dsh-workbuddy2api",version:te,port:this.actualPort||this.preferredPort,accounts:u.length,enabledAccounts:u.filter(p=>!this.scheduler.isAccountUnavailable(p)).length,active:this.scheduler.store.activeUid,discoveredModels:this.discoveredModels.length,uptimeSec:Math.floor((Date.now()-this.startedAt)/1e3)});return}if(e.method==="GET"&&a==="/healthz"){let u=this.getPublicStatusSnapshot();t.setHeader("X-Service","dsh-workbuddy2api"),j(t,u.healthy>0?200:503,{healthy:u.healthy,total:u.total,service:"dsh-workbuddy2api",realm_servable:{cn:u.realm_totals.cn.healthy>0,global:u.realm_totals.global.healthy>0}});return}if(!this.checkAuth(e,s)){let u=e._authError||{status:401,message:"Invalid or missing gateway API key"};j(t,u.status,{error:{message:u.message,type:u.status===429?"rate_limit_error":"authentication_error"}});return}let l=!e._wbUser||e._wbUser.role==="admin",c=()=>{j(t,403,{error:{message:"Admin privileges required for this endpoint",type:"admin_required",code:"admin_required"}})};if(e.method==="GET"&&a==="/status"){if(!l){c();return}j(t,200,this.getStatusPayload());return}let r=a.match(/^\/admin\/accounts\/([^/]+)\/(disable|enable|revive)$/);if(e.method==="POST"&&r){if(!l){c();return}let u=decodeURIComponent(r[1]),p=r[2],h=await Ue(e,t)||{},w=null;if(p==="disable"?w=this.scheduler.store.setManualDisabled(u,!0,h.reason||"manual"):p==="enable"?w=this.scheduler.store.setManualDisabled(u,!1,""):(w=this.scheduler.store.reviveAccount(u),this.scheduler.clearCooldown(u)),!w||!w.found){j(t,404,{error:{message:`account not found: ${u}`,type:"not_found"}});return}j(t,200,{uid:u,manual_disabled:!!w.acc.manualDisabled,manual_reason:w.acc.manualDisabledReason||"",disabled:!!w.acc.disabled,changed:!!w.changed});return}if(e.method==="GET"&&a==="/v1/stats"){if(!l){c();return}let u=this.scheduler.store.getAll(),p=s.searchParams.get("date")||"";j(t,200,{ok:!0,...this.ledger.getStats(this.getModelCatalogMap(),p),discoveredModels:this.discoveredModels.length,pool:{total:u.length,enabled:u.filter(h=>!this.scheduler.isAccountUnavailable(h)).length}});return}if(e.method==="POST"&&a==="/v1/stats/reset"){if(!l){c();return}this.ledger.reset(),j(t,200,{ok:!0,message:"\u7528\u91CF\u8D26\u672C\u5DF2\u6E05\u7A7A"});return}if(e.method==="GET"&&(a==="/v1/models"||a==="/models")){let u=s.searchParams.get("all")==="1",p=s.searchParams.get("free")==="1"||process.env.FREE_ONLY_MODELS==="1"||String(process.env.FREE_ONLY_MODELS||"").toLowerCase()==="true",h=String(e.headers["user-agent"]||"").toLowerCase(),w=s.searchParams.get("bare")==="true"||e.headers["x-include-bare-models"]==="true"||/new-api|one-api|openai|langchain/.test(h),y=this.getModelCatalogMap(),v=this.getModelsList(u,w),C=e._wbUser||null,A=u?v:v.filter(L=>!this.isModelUnusableForPool(L?.id));p&&(A=A.filter(L=>L?.is_free||st(L?.id))),this._isUserRestricted(C)&&(A=A.filter(L=>this.isModelEntryAllowedForUser(C,L,y))),j(t,200,{object:"list",data:A});return}if(e.method==="POST"&&(a==="/v1/chat/completions"||a==="/chat/completions")){let u=await Ue(e,t);if(!u)return;await this.executeChatPipeline(e,t,u,"chat",u.model);return}if(e.method==="POST"&&(a==="/v1/messages"||a==="/messages")){let u=await Ue(e,t);if(!u)return;let p=on(u);await this.executeChatPipeline(e,t,p,"anthropic",u.model);return}if(e.method==="POST"&&(a==="/v1/messages/count_tokens"||a==="/messages/count_tokens")){let u=await Ue(e,t);if(!u)return;j(t,200,{input_tokens:rn(u)});return}if(e.method==="POST"&&(a==="/v1/responses"||a==="/responses")){let u=await Ue(e,t);if(!u)return;let p=gn(u);await this.executeChatPipeline(e,t,p,"responses",u.model);return}if(e.method==="POST"&&(a==="/v1/images/generations"||a==="/v2/images/generations")){await this.handleImageCreate(e,t,!1);return}if(e.method==="POST"&&(a==="/v1/images/edits"||a==="/v2/images/edits")){await this.handleImageCreate(e,t,!0);return}if(e.method==="POST"&&(a==="/v1/videos/generations"||a==="/v2/videos/generations")){await this.handleVideoCreate(e,t);return}if(e.method==="GET"&&(a==="/v1/videos/tasks"||a==="/v2/videos/tasks")){if(!l){c();return}j(t,200,{object:"list",data:[...this.videoTaskAccountMap.entries()].map(([u,p])=>({id:u,...p}))});return}let d=a.match(/^\/v[12]\/videos\/(?:tasks|generations)\/([^/]+)$/);if(e.method==="GET"&&d){let u=decodeURIComponent(d[1]),p=this.videoTaskAccountMap.get(u);if(!l&&!(ie(e._wbUser.allowedModels,p?.model||"kling-video-v3")||ie(e._wbUser.allowedModels,"cn:kling-video-v3"))){j(t,403,{error:{message:"Model access denied for video tasks",type:"model_not_allowed",code:"model_not_allowed"}});return}await this.handleVideoQuery(t,u);return}j(t,404,{error:{message:"Not Found",type:"invalid_request_error"}})}catch(o){t.headersSent||j(t,500,{error:{message:o.message,type:"api_error"}})}}),new Promise(e=>{let t=!1;this.server.once("listening",()=>{this.actualPort=this.server.address().port,console.log(`[loopback] \u{1F680} \u591A\u534F\u8BAE\u517C\u5BB9\u7F51\u5173\u4E0E\u63A7\u5236\u53F0\u5DF2\u5C31\u7EEA: http://127.0.0.1:${this.actualPort}/`),e(this.actualPort)}),this.server.on("error",s=>{if(s.code==="EADDRINUSE"){if(!t&&this.preferredPort!==0){t=!0,setTimeout(()=>{this.server?.listen(this.preferredPort,"0.0.0.0")},200);return}console.warn(`[loopback] \u7AEF\u53E3 ${this.preferredPort} \u88AB\u5360\u7528\uFF0C\u81EA\u52A8\u5206\u914D\u53EF\u7528\u7AEF\u53E3...`),this.server?.listen(0,"0.0.0.0")}}),this.server.listen(this.preferredPort,"0.0.0.0")})}_handleObservedUsageCost(e,t,s,a,o){if(!e||!a)return;a.hasCredit&&(typeof this.scheduler.noteModelCost=="function"&&this.scheduler.noteModelCost(e,t,a.credit,a.totalTokens||0),a.credit>0&&this.scheduler.deductAccountCredits(e,a.credit));let i=a.quota;if(a.hasCredit&&a.credit>0&&(!i||Number(i.percent||0)<100)&&this.markObservedPaidModel(t,a.credit),!!!s?.isFree)return;let c=!!(a.hasCredit&&a.credit>0),r=!!(i&&Number(i.percent||0)>=100);if(!c&&!r)return;let d=Na(i),u=String(t||"").replace(/^(cn:|global:|solo:|trae:)/i,""),p=`free quota exhausted (credit=${Number(a.credit||0).toFixed(2)}, quota=${Number(i?.percent||0)}%)`,h=new Set([u]);if(Array.isArray(i?.shared_models))for(let w of i.shared_models){let y=String(w||"").trim();y&&h.add(y)}for(let w of h)this.scheduler.cooldownFreeQuotaModel(e,d,w,p);o&&this.scheduler.stickyMap.delete(`${o}::${u}`)}async executeChatPipeline(e,t,s,a="chat",o=""){let i=e._wbUser||null,l=this.getModelCatalogMap(),c=this._getRuntimeConfig(),r=String(o||s.model||"").trim(),d=r===""||r.toLowerCase()==="auto"||r.toLowerCase()==="default-model";if(d&&(this._isUserRestricted(i)||c.autoFreeEnabled!==!1)){if(this.isUserModelAllowed(i,"auto-free",l))r="auto-free";else if(Se(i?.modelScope)==="custom"&&!r){let S=(i?.allowedModels||[]).find(E=>E&&!String(E).includes("*"));S&&(r=S)}}else d&&(r="cn:deepseek-v4.1-flash");if(!this.isUserModelAllowed(i,r,l)){let S=`Model "${o||s.model||r}" is not allowed for this API key (only free models and admin-approved models are permitted)`,E=a==="anthropic"?{type:"error",error:{type:"permission_error",message:S}}:{error:{message:S,type:"model_not_allowed",code:"model_not_allowed"}};t.writeHead(403,{"Content-Type":"application/json"}),t.end(JSON.stringify(E));return}let u=!this._isUserRestricted(i),p=this.filterAllowedCandidates(i,r,this.resolveModelCandidates(r,{allowPaidFallback:u}),l);if(p.length===0){let S=`Model "${o||s.model||r}" has no permitted candidate models for this API key`,E=a==="anthropic"?{type:"error",error:{type:"permission_error",message:S}}:{error:{message:S,type:"model_not_allowed",code:"model_not_allowed"}};t.writeHead(403,{"Content-Type":"application/json"}),t.end(JSON.stringify(E));return}let h={...s},w=Da(h),y=!!h.stream,v=`chatcmpl-${Date.now()}`,A=cn(e.headers,h)||un(h)||"",L=pn(h),I=e.headers["x-conversation-request-id"]||mn(A,L),M={conversationId:dn(e.headers,h)||(A?hn(A):""),conversationRequestId:I,traceId:e.headers["x-trace-id"]},g=Date.now(),m=p[0]||"global:hy4free",f=l.get(m)||l.get(m.replace(/^(cn:|global:)/i,"")),b=f?.rate||"-",k=null,T={...h},x=0;try{let S=null;for(let z=0;z<p.length;z++){let q=p[z];if(z<p.length-1&&this.scheduler.isRouteModelCooling(q))continue;m=q,f=l.get(m)||l.get(m.replace(/^(cn:|global:)/i,"")),b=f?.rate||"-",T={...h,model:m},this.applyPromptMode(T);let W=this.getFreeRealmsForModel(m,l),J=!1;for(;!J;)try{k=await this.scheduler.executeWithFailover(m,async Z=>{let ce=new AbortController,Xt=Number(c.headerTimeoutMs||45e3),bt=Xt>0?setTimeout(()=>ce.abort(new Error(`Upstream header timed out after ${Xt}ms`)),Xt):null;bt?.unref&&bt.unref();try{return{...await this.client.chatStream(Z,T,ce.signal,M),abortController:ce}}finally{bt&&clearTimeout(bt)}},{sessionKey:A,isFree:!!f?.isFree,freeRealms:W,hasBackupCandidate:z<p.length-1}),J=!0}catch(Z){if(Z.kind===P.PROMPT_TOO_LONG&&x<2){let ce=ja(T);if(ce.pruned){x+=1,T=ce.payload,console.warn(`[loopback] 11115 \u4E0A\u4E0B\u6587\u8D85\u9650\uFF0C\u81EA\u52A8\u88C1\u526A\u6700\u65E9\u5BF9\u8BDD\u8F6E\u6B21\u62A2\u6551\u91CD\u8BD5 (${x}/2)...`);continue}}if(S=Z,Z.kind===P.CONTENT_BLOCKED||Z.kind===P.IMAGE_INVALID||Z.kind===P.PROMPT_TOO_LONG||Z.kind===P.BAD_PARAMS||Z.code==="waf_ip_blocked")throw Z;z<p.length-1&&(this.scheduler.tripRouteModel(q,6e4),console.warn(`[failover] \u5019\u9009\u6A21\u578B ${q} \u4E0D\u53EF\u7528 (${Z.message})\uFF0C\u81EA\u52A8\u5207\u6362\u81F3 ${p[z+1]}`));break}if(k)break}if(!k)throw S||new Error("all accounts and candidate models are unavailable, please retry later");let E=k.account?.account?.uid||"",B=k.account?.account?.nickname||E.slice(0,8)||"-",D=k.account?.auth?.realm||"-";if(this.scheduler.beginInFlight(v,{uid:E,nickname:B,realm:D,model:m,rate:b,mode:y?"stream":"sync",protocol:a}),k.isVideo){try{if(y)if(a==="anthropic"){let q=Rs(t,r);await k.executeVideo(W=>{q.pushOpenAIEvent({choices:[{delta:{content:W}}]})}),q.finish({promptTokens:20,completionTokens:60})}else Ne(t),await k.executeVideo(q=>{t.write(Es(v,r,q))}),t.write(Es(v,r,"","stop")),t.write(`data: [DONE]

`),t.end();else{let q="";await k.executeVideo(J=>{q+=J});let W={id:v,object:"chat.completion",created:Math.floor(Date.now()/1e3),model:r,choices:[{index:0,message:{role:"assistant",content:q},finish_reason:"stop"}],usage:{prompt_tokens:20,completion_tokens:Math.max(1,Math.ceil(q.length/4))}};a==="anthropic"?j(t,200,Ms(W,r)):a==="responses"?j(t,200,Bs(W,r)):j(t,200,W)}let z=Date.now()-g;this.ledger.record(m,20,60,!1,{durationMs:z,success:!0}),this.ledger.addRequestLog({model:m,rate:b,mode:y?"stream":"sync",protocol:a,status:200,uid:E,account:B,realm:D,ttfbMs:0,durationMs:z,promptTokens:20,completionTokens:60,hasCredit:!1})}finally{this.scheduler.endInFlight(v),k.release()}return}let N=k.bodyStream.getReader(),Q=new TextDecoder,U=!1,K=null,G=c.streamIdleTimeoutMs,se=()=>{K&&clearTimeout(K),G>0&&(K=setTimeout(()=>{U=!0,k.abortController?.abort?.(),N.cancel().catch(()=>{})},G),K.unref&&K.unref())},Y=()=>{t.writableEnded||(U=!0,k.abortController?.abort?.(),N.cancel().catch(()=>{}))};t.on("close",Y);let ve={model:m.replace(/^(cn:|global:)/i,""),hasImage:w,modelInCatalog:!!f,modelSupportsImages:!!(f?.supportsImages??!0)};if(y){let z=null;a==="anthropic"?z=Rs(t,r):a==="responses"?z=bn(t,r):Ne(t);let q=Is(t,{forwardRaw:a==="chat",startTime:g,transformErrorFrame:W=>Oa(W,ve,(J,Z)=>this.client.classifyError(J,Z)),onEvent:W=>{z&&W&&z.pushOpenAIEvent(W)}});try{for(se();!U;){let{done:J,value:Z}=await N.read();if(J)break;se(),q.push(Q.decode(Z,{stream:!0}))}let W=Q.decode();W&&q.push(W),q.finish(),z?z.finish(q.getUsage()):t.writableEnded||t.end()}finally{K&&clearTimeout(K),q.stop(),t.off("close",Y),this.scheduler.endInFlight(v),k.release();let W=q.getUsage();this.userManager&&i&&W.hasCredit&&W.credit>0&&this.userManager.deductUserCredit(i,W.credit),this._handleObservedUsageCost(E,m,f,W,A);let J=Date.now()-g;this.ledger.record(m,W.promptTokens,W.completionTokens,W.cacheHit,{...W,durationMs:J,success:!U}),this.ledger.addRequestLog({model:m,rate:b,mode:"stream",protocol:a,status:200,uid:E,account:B,realm:D,...W,durationMs:J})}return}let me="",ye="",oe="stop",gt=new Map,at=Is(null,{forwardRaw:!1,heartbeatMs:0,startTime:g,onEvent:z=>{let q=z?.choices?.[0];if(!q)return;let W=q.delta||{};if(typeof W.content=="string"&&(me+=W.content),typeof W.reasoning_content=="string"&&(ye+=W.reasoning_content),Array.isArray(W.tool_calls))for(let J of W.tool_calls){if(!J)continue;let Z=typeof J.index=="number"?J.index:gt.size,ce=gt.get(Z)||{id:"",type:"function",function:{name:"",arguments:""}};J.id&&(ce.id=J.id),J.type&&(ce.type=J.type),J.function?.name&&(ce.function.name+=J.function.name),typeof J.function?.arguments=="string"&&(ce.function.arguments+=J.function.arguments),gt.set(Z,ce)}q.finish_reason&&(oe=q.finish_reason)}});try{for(se();!U;){let{done:q,value:W}=await N.read();if(q)break;se(),at.push(Q.decode(W,{stream:!0}))}let z=Q.decode();z&&at.push(z),at.finish()}finally{K&&clearTimeout(K),at.stop(),t.off("close",Y),this.scheduler.endInFlight(v),k.release()}let nt=[...gt.entries()].sort((z,q)=>z[0]-q[0]).map(([,z])=>({id:z.id||`call_${Date.now()}`,type:z.type||"function",function:{name:z.function.name,arguments:z.function.arguments||""}}));nt=Wa(nt).map(z=>({...z,function:{...z.function,arguments:z.function.arguments||"{}"}}));let Jt={role:"assistant",content:nt.length>0&&!me?null:me};ye&&(Jt.reasoning_content=ye),nt.length>0&&(Jt.tool_calls=nt,oe==="stop"&&(oe="tool_calls"));let ae=at.getUsage();this.userManager&&i&&ae.hasCredit&&ae.credit>0&&this.userManager.deductUserCredit(i,ae.credit),this._handleObservedUsageCost(E,m,f,ae,A);let Xs=Date.now()-g,Vt={id:v,object:"chat.completion",created:Math.floor(Date.now()/1e3),model:r,choices:[{index:0,message:Jt,finish_reason:oe}],usage:{prompt_tokens:ae.promptTokens,completion_tokens:ae.completionTokens,total_tokens:ae.promptTokens+ae.completionTokens,...ae.hasCredit?{credit:ae.credit,cost_credits:ae.credit}:{}}};a==="anthropic"?j(t,200,Ms(Vt,r)):a==="responses"?j(t,200,Bs(Vt,r)):j(t,200,Vt),this.ledger.record(m,ae.promptTokens,ae.completionTokens,ae.cacheHit,{...ae,durationMs:Xs,success:!0}),this.ledger.addRequestLog({model:m,rate:b,mode:"sync",protocol:a,status:200,uid:E,account:B,realm:D,...ae,durationMs:Xs})}catch(S){this.scheduler.endInFlight(v);let E=S.status&&S.status>=400&&S.status<600?S.status:S.kind===P.SOFT_RATE?429:503;S.retryAfterSec>0&&!t.headersSent&&t.setHeader("Retry-After",String(S.retryAfterSec));let B=S.kind||P.NONE,D=bs(B,S.message,{model:m.replace(/^(cn:|global:)/i,""),hasImage:w,modelInCatalog:!!f,modelSupportsImages:!!(f?.supportsImages??!0)})||Pa,N=Date.now()-g;this.ledger.record(m,0,0,!1,{durationMs:N,success:!1}),this.ledger.addRequestLog({model:m,rate:b,mode:y?"stream":"sync",protocol:a,status:E,uid:"-",account:"-",realm:"-",durationMs:N,error:S.message}),t.headersSent||(a==="anthropic"?j(t,E,{type:"error",error:{type:S.code||"api_error",message:S.message,gateway_hint:D}}):j(t,E,{error:{message:S.message,type:S.code||"api_error",code:S.code||(E===429?"rate_limit_exceeded":"no_healthy_account"),gateway_hint:D}}))}}async handleVideoCreate(e,t){let s=await Ue(e,t);if(!s)return;let a=String(s.model||"kling-video-v3"),o=this.resolveModel(a),i=o.includes("minimax")||o.includes("hailuo")||o.includes("\u6D77\u87BA")?"minimax-video-h3":"kling-video-v3",l=e._wbUser||null;if(this._isUserRestricted(l)&&!(ie(l.allowedModels,a)||ie(l.allowedModels,i)||ie(l.allowedModels,`cn:${i}`))){j(t,403,{error:{message:`Model "${a}" is not allowed for this API key (only free models and admin-approved models are permitted)`,type:"model_not_allowed",code:"model_not_allowed"}});return}let c=await this.scheduler.executeWithFailover(o,async r=>{let d=this.client.getChatBase(r),u=await fetch(`${d}${We}`,{method:"POST",headers:this.client.buildHeaders(r,!1),body:JSON.stringify({...s,model:i}),signal:AbortSignal.timeout(3e4)}),p=await u.json().catch(()=>({}));return!u.ok||p.code!==0&&p.code!==200?{ok:!1,status:u.status,kind:this.client.classifyError(u.status,p),message:p.msg||p.message||`\u89C6\u9891\u4EFB\u52A1\u521B\u5EFA\u5931\u8D25 (${u.status})`}:{ok:!0,data:p}});try{let r=c.data?.data?.id||c.data?.id;if(r){if(this.videoTaskAccountMap.size>200){let d=this.videoTaskAccountMap.keys().next().value;this.videoTaskAccountMap.delete(d)}this.videoTaskAccountMap.set(r,{uid:c.account.account.uid,model:i,createdAt:Date.now(),status:c.data?.data?.status||c.data?.status||"queued"})}j(t,200,{id:r,object:"video.generation",model:i,...c.data?.data||c.data||{}})}finally{c.release()}}async handleVideoQuery(e,t){let s=this.videoTaskAccountMap.get(t),a=s?this.scheduler.store.get(s.uid):null,o=async l=>{let c=this.client.getChatBase(l),r=await fetch(`${c}${We}/${encodeURIComponent(t)}`,{headers:this.client.buildHeaders(l,!1),signal:AbortSignal.timeout(15e3)}),d=await r.json().catch(()=>({}));return r.ok?{ok:!0,data:d}:{ok:!1,status:r.status,kind:this.client.classifyError(r.status,d),message:d.msg||`\u67E5\u8BE2\u89C6\u9891\u4EFB\u52A1\u5931\u8D25 (${r.status})`}};if(a){let l=await o(a);if(l.ok){s&&(s.status=l.data?.data?.status||l.data?.status||s.status),j(e,200,l.data?.data||l.data);return}}let i=await this.scheduler.executeWithFailover("kling-video-v3",o);try{j(e,200,i.data?.data||i.data)}finally{i.release()}}async handleImageCreate(e,t,s=!1){let a={};if(String(e.headers["content-type"]||"").toLowerCase().includes("multipart/form-data"))try{let u=await new Request("http://localhost/upload",{method:"POST",headers:e.headers,body:e,duplex:"half"}).formData();a.model=String(u.get("model")||"").trim(),a.prompt=String(u.get("prompt")||""),a.size=String(u.get("size")||"").trim(),u.get("n")&&(a.n=Number(u.get("n"))||1),u.get("response_format")&&(a.response_format=String(u.get("response_format"))),u.get("quality")&&(a.quality=String(u.get("quality"))),u.get("style")&&(a.style=String(u.get("style"))),u.get("background")&&(a.background=String(u.get("background"))),u.get("input_fidelity")&&(a.input_fidelity=String(u.get("input_fidelity")));let p=[];for(let h of["image","image[]"])for(let w of u.getAll(h))if(typeof w=="string"&&w.trim())p.push(w.trim());else if(w&&typeof w.arrayBuffer=="function"){let y=Buffer.from(await w.arrayBuffer());if(y.length>0){let v=w.type&&w.type.startsWith("image/")?w.type:"image/png";p.push(`data:${v};base64,${y.toString("base64")}`)}}p.length>0&&(a.image=p)}catch(u){j(t,400,{error:{message:`Invalid multipart form data: ${u.message}`,type:"invalid_request_error"}});return}else if(a=await Ue(e,t),!a)return;if(!String(a.prompt||"").trim()){j(t,400,{error:{message:"prompt is required",type:"invalid_request_error"}});return}let i=s?"hunyuan-image-v2.0-general-edit":"hunyuan-image-v3.0",l=String(a.model||i).trim()||i,c=re(l),r=e._wbUser||null;if(this._isUserRestricted(r)&&!(ie(r.allowedModels,l)||ie(r.allowedModels,c)||ie(r.allowedModels,`cn:${c}`))){j(t,403,{error:{message:`Model "${l}" is not allowed for this API key (only permitted models are allowed)`,type:"model_not_allowed",code:"model_not_allowed"}});return}let d=this.resolveModel(l);try{let u=await this.scheduler.executeWithFailover(d,async p=>{let h=await vn(this.client,p,{...a,model:c},s);return h.ok?{ok:!0,data:h}:h});try{let p=u.data,h=Number(p?.usage?.credit||0);p?.usage&&p.usage.credit!==void 0&&typeof this.scheduler.noteModelCost=="function"&&this.scheduler.noteModelCost(u.account.account.uid,c,h,p.usage.total_tokens||0),h>0&&(this.scheduler.deductAccountCredits(u.account.account.uid,h),this.userManager&&r&&this.userManager.deductUserCredit(r,h)),j(t,200,{created:p.created||Math.floor(Date.now()/1e3),data:p.data||[],...p.usage?{usage:p.usage}:{}})}finally{u.release()}}catch(u){let p=u.statusCode||502;j(t,p,{error:{message:u.message,type:u.code||"api_error"}})}}stop(){if(this.server){try{this.server.closeAllConnections?.()}catch{}try{this.server.closeIdleConnections?.()}catch{}try{this.server.close()}catch{}this.server=null}}};function Fs(n=""){return n.length<=20?n:`${n.slice(0,15)}...${n.slice(-5)}`}function hi(n,e,t="alert"){let s=String(n||"").toLowerCase();return s.includes("feishu.cn")||s.includes("larksuite.com")?{msg_type:"text",content:{text:e}}:s.includes("qyapi.weixin.qq.com")||s.includes("dingtalk.com")?{msgtype:"text",text:{content:e}}:s.includes("api.telegram.org")?{text:e}:s.includes("discord.com/api/webhooks")||s.includes("discordapp.com/api/webhooks")?{content:e}:{event:t,text:e,timestamp:Math.floor(Date.now()/1e3)}}var jt=class{constructor(e={}){this.configStore=e.configStore||null,this.fetchFn=e.fetchFn||fetch,this.lastAlertAt=new Map,this.history=[]}getConfig(){let t=(this.configStore?this.configStore.getAll():{}).alerts||{};return{enabled:!!t.enabled,webhooks:Array.isArray(t.webhooks)?t.webhooks.filter(Boolean):[],events:Array.isArray(t.events)&&t.events.length>0?t.events:["ban","401","cooling","low_credit"],minCredit:Math.max(0,Number(t.minCredit??50)||0)}}isEventAllowed(e){let t=this.getConfig();return!t.enabled||t.webhooks.length===0?!1:t.events.length===0?!0:t.events.some(s=>String(s).toLowerCase()===String(e).toLowerCase())}_shouldThrottle(e,t){let s=Date.now(),a=this.lastAlertAt.get(e)||0;if(s-a<t)return!0;if(this.lastAlertAt.set(e,s),this.lastAlertAt.size>500){let o=this.lastAlertAt.keys().next().value;this.lastAlertAt.delete(o)}return!1}_recordHistory(e,t,s){this.history.unshift({id:`alt-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,event:e,summary:t.slice(0,200),time:new Date().toISOString(),results:s}),this.history.length>30&&(this.history.length=30)}async _sendSingleWebhook(e,t,s){let a=hi(e,t,s),o=await this.fetchFn(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a),signal:AbortSignal.timeout(8e3)});if(!o.ok)throw new Error(`HTTP ${o.status}`);return!0}async dispatch(e,t="alert"){let{webhooks:s}=this.getConfig();if(s.length===0)return{ok:!1,results:[{target:"-",ok:!1,error:"\u672A\u914D\u7F6E\u4EFB\u4F55 Webhook \u5730\u5740"}]};let a=[];for(let o of s)try{await this._sendSingleWebhook(o,e,t),a.push({target:Fs(o),ok:!0})}catch(i){console.warn(`[alert] webhook \u53D1\u9001\u5931\u8D25 (${Fs(o)}): ${i.message}`),a.push({target:Fs(o),ok:!1,error:i.message})}return this._recordHistory(t,e,a),{ok:a.some(o=>o.ok),results:a}}notifyBan(e,t,s){if(!this.isEventAllowed("ban")||this._shouldThrottle(`ban:${e}`,900*1e3))return;let a=`\u{1F6A8}\u3010DSH-WorkBuddy2API \u544A\u8B66\u3011\u8D26\u53F7\u5F02\u5E38\u5C01\u7981/\u505C\u7528
\u2022 \u8D26\u53F7: ${t||"-"} (${e})
\u2022 \u539F\u56E0: ${s}
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}
\u2022 \u5EFA\u8BAE: \u8BF7\u5728\u63A7\u5236\u53F0\u68C0\u67E5\u8D26\u53F7\u72B6\u6001\u6216\u91CD\u65B0\u6388\u6743 Token\u3002`;this.dispatch(a,"ban").catch(()=>{})}notifyAuthFailed(e,t,s){if(!this.isEventAllowed("401")||this._shouldThrottle(`401:${e}`,900*1e3))return;let a=`\u26A0\uFE0F\u3010DSH-WorkBuddy2API \u544A\u8B66\u3011\u8D26\u53F7\u51ED\u8BC1\u5931\u6548 (401/12153)
\u2022 \u8D26\u53F7: ${t||"-"} (${e})
\u2022 \u9519\u8BEF: ${String(s||"").slice(0,180)}
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}`;this.dispatch(a,"401").catch(()=>{})}notifyAllCooling(e,t){if(!this.isEventAllowed("cooling")||this._shouldThrottle(`cooling:${e||"all"}:${t}`,600*1e3))return;let s=`\u{1F525}\u3010DSH-WorkBuddy2API \u544A\u8B66\u3011\u5168\u6C60\u51B7\u5374/\u65E0\u53EF\u7528\u5065\u5EB7\u8D26\u53F7
\u2022 \u57DF: ${e||"all"}
\u2022 \u6A21\u578B: ${t}
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}
\u2022 \u5EFA\u8BAE: \u8BF7\u8865\u5145\u540C\u57DF\u8D26\u53F7\u6216\u5F00\u542F auto-free \u591A\u6A21\u578B\u515C\u5E95\u3002`;this.dispatch(s,"cooling").catch(()=>{})}notifyLowCredit(e,t,s){if(!this.isEventAllowed("low_credit"))return;let{minCredit:a}=this.getConfig();if(s>=a||this._shouldThrottle(`low_credit:${e}`,3600*1e3))return;let o=`\u{1F4B0}\u3010DSH-WorkBuddy2API \u544A\u8B66\u3011\u8D26\u53F7\u79EF\u5206\u4F4E\u4E8E\u9884\u8B66\u9608\u503C
\u2022 \u8D26\u53F7: ${t||"-"} (${e})
\u2022 \u5269\u4F59\u79EF\u5206: ${s} (< \u9608\u503C ${a})
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}`;this.dispatch(o,"low_credit").catch(()=>{})}async sendTestAlert(){let e=`\u{1F514}\u3010DSH-WorkBuddy2API \u6D4B\u8BD5\u901A\u77E5\u3011
\u2022 \u72B6\u6001: Webhook \u544A\u8B66\u901A\u9053\u8FDE\u901A\u6B63\u5E38
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}`;return this.dispatch(e,"test")}};var Ce=$(require("node:fs"),1),zs=$(require("node:os"),1),Fe=$(require("node:path"),1);var mt=new Map;function Sn(n){return n==="global"?{base:V,origin:V}:{base:ee,origin:X}}function Ws(n,e=""){let t={"Content-Type":"application/json",Accept:"application/json, text/plain, */*","X-Requested-With":"XMLHttpRequest",Origin:n,Referer:`${n}/`,"User-Agent":"CLI/2.63.2 CodeBuddy/2.63.2"};return e&&(t.Authorization=`Bearer ${e}`),t}async function Cn(n="cn"){let e=n==="global"?"global":"cn",{base:t,origin:s}=Sn(e),a=await fetch(`${t}/v2/plugin/auth/state?platform=CLI`,{method:"POST",headers:Ws(s),body:JSON.stringify({}),signal:AbortSignal.timeout(15e3)}),o=await a.json().catch(()=>({}));if(!a.ok||o.code!==0)throw new Error(o.msg||`\u83B7\u53D6\u6388\u6743\u94FE\u63A5\u5931\u8D25 (HTTP ${a.status})`);let i=o.data?.state,l=(o.data?.authUrl||"").trim();if(!i||!l)throw new Error("\u4E0A\u6E38\u672A\u8FD4\u56DE\u5B8C\u6574\u7684 OAuth \u6388\u6743\u5730\u5740\u6216 state");let c=Date.now();for(let[r,d]of mt.entries())c-d.createdAt>900*1e3&&mt.delete(r);return mt.set(i,{realm:e,createdAt:c}),{state:i,url:l,realm:e}}async function In(n,e,t,s=null){let o=mt.get(e)?.realm||(n==="global"?"global":"cn"),{base:i,origin:l}=Sn(o),c;try{c=await fetch(`${i}/v2/plugin/auth/token?state=${encodeURIComponent(e)}`,{method:"GET",headers:Ws(l),signal:AbortSignal.timeout(12e3)})}catch(M){return{success:!1,waiting:!0,notice:`\u7B49\u5F85\u6388\u6743\u54CD\u5E94 (${M.message})`}}let r=await c.json().catch(()=>({}));if(!c.ok||r.code!==0||!r.data?.accessToken)return{success:!1,waiting:!0};let d=r.data,u=d.domain||(o==="global"?"www.workbuddy.ai":"copilot.tencent.com"),p={};try{let g=await(await fetch(`${i}/v2/plugin/login/account?state=${encodeURIComponent(e)}`,{method:"GET",headers:Ws(l,d.accessToken),signal:AbortSignal.timeout(12e3)})).json().catch(()=>({}));g.code===0&&g.data&&(p=g.data)}catch{}let h=Ie(d.accessToken)||{},w=String(p.uid||p.userId||h.sub||h.uid||`wb-${Date.now().toString(36)}`).trim(),y=String(p.nickname||p.userName||h.email||h.name||h.nickname||`Account-${w.slice(0,8)}`).trim(),v=String(p.enterpriseId||"").trim(),C=String(p.provider||p.idp||p.loginType||p.type||h.provider||"").trim(),A=0;Number(h.exp)>0?A=Number(h.exp)*1e3:Number(d.expiresIn)>0&&Number(d.expiresIn)<86400*3650?A=Date.now()+Number(d.expiresIn)*1e3:A=Date.now()+7200*1e3;let L={account:{uid:w,nickname:y,enterpriseId:v,provider:C},auth:{realm:o,accessToken:d.accessToken,refreshToken:d.refreshToken||"",expiresAt:A,domain:u},disabled:!1,disabledReason:"",source:"oauth-browser"},I=null;if(o==="global")try{I=await xe(L,s),L._trialAutoChecked=!0}catch{}else{try{await le(L)}catch{}try{await Me(L)}catch{}try{await Re(L)}catch{}}let R=null;if(s&&typeof s.fetchBalance=="function")try{R=await s.fetchBalance(L),L.balance=R}catch{}return t.upsert(L),t.setActive(w),mt.delete(e),{success:!0,waiting:!1,account:{uid:w,nickname:y,realm:o,provider:C},balance:R,trialClaimed:!!I?.claimed}}var ht="/activity/workbuddy/invitation/v2",fi={12301:"\u9080\u8BF7\u7801\u65E0\u6548\u6216\u4E0D\u5B58\u5728\uFF08\u6CE8\u610F\u56FD\u9645\u7248\u4E0E\u56FD\u5185\u7248\u4E0D\u4E92\u901A\uFF09",12302:"\u4E0D\u80FD\u7ED1\u5B9A\u81EA\u5DF1\u7684\u9080\u8BF7\u7801",12303:"\u5F53\u524D\u8D26\u53F7\u5DF2\u7ECF\u7ED1\u5B9A\u8FC7\u9080\u8BF7\u4EBA\uFF0C\u4E0D\u53EF\u91CD\u590D\u7ED1\u5B9A",12304:"\u4EC5\u9650\u65B0\u6CE8\u518C\u8D26\u53F7\u53EF\u7ED1\u5B9A\u9080\u8BF7\u7801",12305:"\u5F53\u524D\u9080\u8BF7\u6D3B\u52A8\u5DF2\u7ED3\u675F",12306:"\u6D3B\u52A8\u6216\u533A\u670D\u4E0D\u5339\u914D\uFF08\u8BF7\u6838\u5BF9\u56FD\u5185\u7248/\u56FD\u9645\u7248\uFF09",12310:"\u5F53\u524D\u8D26\u53F7\u5DF2\u7ECF\u7ED1\u5B9A\u8FC7\u9080\u8BF7\u4EBA\uFF0C\u4E0D\u53EF\u91CD\u590D\u7ED1\u5B9A",12311:"\u4EC5\u9650\u65B0\u6CE8\u518C\u8D26\u53F7\u53EF\u7ED1\u5B9A\u9080\u8BF7\u7801",12312:"\u5F53\u524D\u9080\u8BF7\u6D3B\u52A8\u5DF2\u7ED3\u675F",12313:"\u4E0D\u80FD\u7ED1\u5B9A\u81EA\u5DF1\u7684\u9080\u8BF7\u7801",12314:"\u6D3B\u52A8\u6216\u533A\u670D\u4E0D\u5339\u914D",12317:"\u5DF2\u8D85\u8FC7\u65B0\u7528\u6237\u7ED1\u5B9A\u65F6\u95F4\u7A97\u53E3",12319:"\u9080\u8BF7\u7801\u65E0\u6548\u6216\u5DF2\u5931\u6548"};function gi(n){let e=String(n||"").trim();if(!e)return"";if(e.includes("://")||e.includes("inviteCode=")||e.includes("invite_code=")||e.includes("code="))try{let t=e.startsWith("http")?e:`https://www.workbuddy.ai/?${e.replace(/^[/?]+/,"")}`,s=new URL(t),a=s.searchParams.get("inviteCode")||s.searchParams.get("invite_code")||s.searchParams.get("code");if(a)return a.trim()}catch{}return e}function bi(n,e){let t=String(e||"").trim();return t?n?.auth?.realm==="global"?`https://www.workbuddy.ai/?inviteCode=${encodeURIComponent(t)}`:`https://www.workbuddy.cn/events/invite?inviteCode=${encodeURIComponent(t)}`:""}async function ft(n,e,t,s){let a=async()=>{let c=await fetch(n,{...e,headers:{...e.headers||{},Authorization:`Bearer ${t.auth.accessToken}`},signal:AbortSignal.timeout(1e4)}),r=await c.json().catch(()=>({}));return{res:c,json:r}},{res:o,json:i}=await a();if((o.status===401||i.code===401||i.code===12153||i.code===10002)&&s&&t.auth?.refreshToken)try{await s.refreshToken(t),{res:o,json:i}=await a()}catch{}return{res:o,json:i}}async function En(n,e=null){if(!n?.account?.uid)throw new Error("\u8D26\u53F7\u4FE1\u606F\u65E0\u6548");let s=n.auth?.realm==="global"?V:X,a={Accept:"application/json","Content-Type":"application/json","X-CodeBuddy-Request":"1",Origin:s,Referer:`${s}/`},[o,i,l,c]=await Promise.all([ft(`${s}${ht}/my-code`,{method:"GET",headers:a},n,e).catch(A=>({res:{ok:!1},json:{msg:A.message}})),ft(`${s}${ht}/my-rewards`,{method:"GET",headers:a},n,e).catch(()=>({res:{ok:!1},json:{}})),ft(`${s}${ht}/invite-records`,{method:"GET",headers:a},n,e).catch(()=>({res:{ok:!1},json:{}})),ft(`${s}${ht}/my-progress`,{method:"GET",headers:a},n,e).catch(()=>({res:{ok:!1},json:{}}))]),r=o.res.ok&&o.json.code===0?o.json.data||{}:null,d=c.res.ok&&c.json.code===0?c.json.data||{}:null,u=i.res.ok&&i.json.code===0?i.json.data||{}:null,p=l.res.ok&&l.json.code===0?l.json.data||{}:null,h=String(r?.invite_code||d?.invite_code||"").trim(),w=bi(n,h),y=Number(p?.total_invited??d?.invite_count??0),v=Number(p?.total_used??u?.valid_invite_count??d?.valid_invite_count??0),C=Number(u?.total_credits??p?.total_credits??d?.total_credits??0);return{inviteCode:h,inviteUrl:w,expiresAt:r?.expires_at||"never",invitedCount:y,validInviteCount:v,rewardCredit:C,baseCredits:Number(u?.base_credits??d?.base_credits??0),promotionCredits:Number(u?.promotion_credits??d?.promotion_credits??0),paymentCredits:Number(u?.payment_credits??d?.payment_credits??0),capValue:Number(u?.cap_value??3e4),friends:p?.friends||d?.invited_users||[],error:!h&&o.json?.msg?o.json.msg:""}}async function Mn(n,e,t=null){let s=gi(e);if(!s)return{ok:!1,message:"\u9080\u8BF7\u7801\u4E0D\u80FD\u4E3A\u7A7A"};let o=n.auth?.realm==="global"?V:X,i={Accept:"application/json","Content-Type":"application/json","X-CodeBuddy-Request":"1",Origin:o,Referer:`${o}/`};try{let{res:l,json:c}=await ft(`${o}${ht}/bind`,{method:"POST",headers:i,body:JSON.stringify({inviteCode:s})},n,t);if(l.ok&&c.code===0){let d=Number(c.data?.credit||c.data?.reward_credit||c.data?.granted_credits||0);return{ok:!0,inviteCode:s,reward:d,message:d>0?`\u7ED1\u5B9A\u6210\u529F\uFF0C\u83B7\u5F97 +${d} \u79EF\u5206\uFF01`:"\u9080\u8BF7\u7801\u7ED1\u5B9A\u6210\u529F\uFF01"}}let r=fi[c.code];return{ok:!1,code:c.code,message:r||c.msg||`\u7ED1\u5B9A\u5931\u8D25 (HTTP ${l.status})`}}catch(l){return{ok:!1,message:`\u7ED1\u5B9A\u8BF7\u6C42\u5F02\u5E38: ${l.message}`}}}var js=$(require("node:zlib"),1);var yi=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let s=0;s<8;s++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function ki(n){let e=4294967295;for(let t=0;t<n.length;t++)e=yi[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function wi(n){let e=[],t=[],s=0;for(let i of n){let l=Buffer.from(i.name,"utf8"),c=Buffer.isBuffer(i.content)?i.content:Buffer.from(i.content,"utf8"),r=js.default.deflateRawSync(c),d=ki(c),u=Buffer.alloc(30);u.writeUInt32LE(67324752,0),u.writeUInt16LE(20,4),u.writeUInt16LE(2048,6),u.writeUInt16LE(8,8),u.writeUInt16LE(0,10),u.writeUInt16LE(0,12),u.writeUInt32LE(d,14),u.writeUInt32LE(r.length,18),u.writeUInt32LE(c.length,22),u.writeUInt16LE(l.length,26),u.writeUInt16LE(0,28),e.push(u,l,r);let p=Buffer.alloc(46);p.writeUInt32LE(33639248,0),p.writeUInt16LE(20,4),p.writeUInt16LE(20,6),p.writeUInt16LE(2048,8),p.writeUInt16LE(8,10),p.writeUInt16LE(0,12),p.writeUInt16LE(0,14),p.writeUInt32LE(d,16),p.writeUInt32LE(r.length,20),p.writeUInt32LE(c.length,24),p.writeUInt16LE(l.length,28),p.writeUInt16LE(0,30),p.writeUInt16LE(0,32),p.writeUInt16LE(0,34),p.writeUInt16LE(0,36),p.writeUInt32LE(0,38),p.writeUInt32LE(s,42),t.push(p,l),s+=30+l.length+r.length}let a=t.reduce((i,l)=>i+l.length,0),o=Buffer.alloc(22);return o.writeUInt32LE(101010256,0),o.writeUInt16LE(0,4),o.writeUInt16LE(0,6),o.writeUInt16LE(n.length,8),o.writeUInt16LE(n.length,10),o.writeUInt32LE(a,12),o.writeUInt32LE(s,16),o.writeUInt16LE(0,20),Buffer.concat([...e,...t,o])}function xi(n){let e=[],t=-1;for(let i=n.length-22;i>=Math.max(0,n.length-65557);i--)if(n.readUInt32LE(i)===101010256){t=i;break}if(t===-1)return e;let s=n.readUInt32LE(t+16),a=n.readUInt16LE(t+10),o=s;for(let i=0;i<a&&o+46<=n.length&&n.readUInt32LE(o)===33639248;i++){let l=n.readUInt16LE(o+10),c=n.readUInt32LE(o+20),r=n.readUInt16LE(o+28),d=n.readUInt16LE(o+30),u=n.readUInt16LE(o+32),p=n.readUInt32LE(o+42),h=n.toString("utf8",o+46,o+46+r);if(o+=46+r+d+u,h.endsWith("/")||p+30>n.length||n.readUInt32LE(p)!==67324752)continue;let w=n.readUInt16LE(p+26),y=n.readUInt16LE(p+28),v=p+30+w+y,C=v+c;if(C>n.length)continue;let A=n.subarray(v,C);try{let L=null;l===0?L=Buffer.from(A):l===8&&(L=js.default.inflateRawSync(A)),L&&e.push({name:h,content:L})}catch{}}return e}function vi(n){return n.replace(/\/\*[\s\S]*?\*\//g,"").split(/\r?\n/).filter(e=>{let t=e.trim();return t&&!t.startsWith("//")&&!t.startsWith("#")}).join(`
`).trim()}function Rn(n,e="global"){if(!n||typeof n!="object")return null;let t=n.auth?.accessToken||n.auth?.access_token||n.accessToken||n.access_token||n.token||"",s=n.auth?.refreshToken||n.auth?.refresh_token||n.refreshToken||n.refresh_token||"";if(t&&(t.startsWith("http://")||t.startsWith("https://"))&&(t=""),s&&(s.startsWith("http://")||s.startsWith("https://"))&&(s=""),!t&&!s)return null;let a=Ie(t)||Ie(s)||{},o=n.account?.uid||n.uid||n.userId||a.sub||a.uid||`user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,i=(n.auth?.realm||n.realm||"").toLowerCase();if(!i){let c=String(n.auth?.domain||n.domain||a.iss||"").toLowerCase();c.includes("codebuddy")||c.includes("tencent")?i="cn":c.includes("workbuddy")?i="global":i=e}let l=n.account?.nickname||n.nickname||n.userName||n.email||a.email||a.name||a.nickname||`Account-${String(o).slice(0,8)}`;return{account:{uid:String(o),nickname:String(l),enterpriseId:n.account?.enterpriseId||n.enterpriseId||"",provider:n.account?.provider||n.provider||a.provider||""},auth:{realm:i==="cn"?"cn":"global",accessToken:t,refreshToken:s||t,expiresAt:n.auth?.expiresAt||n.expiresAt||(a.exp?a.exp*1e3:Date.now()+72e5),domain:n.auth?.domain||n.domain||(i==="cn"?"copilot.tencent.com":"www.workbuddy.ai")},disabled:!!n.disabled,disabledReason:n.disabledReason||"",source:n.source||"batch-import",updatedAt:Date.now()}}function _i(n){let e=String(n||"").replace(/\\/g,"/").trim();if(!e||e.endsWith("/"))return!0;let t=e.toLowerCase(),s=t.split("/").pop()||"";return!!(!s||s.startsWith(".")||t.includes("__macosx/")||t.startsWith("data/")||s==="users.json"||s==="settings.json"||s==="state.json"||s==="usage.json"||s==="package.json"||s==="package-lock.json")}function Bn(n,e="global"){let t=Buffer.isBuffer(n)?n:Buffer.from(String(n||""),"utf8"),s=[];if(t.length>=4&&t[0]===80&&t[1]===75){let i=xi(t);for(let l of i){if(_i(l.name))continue;let c=l.name.toLowerCase();if(c.endsWith(".json")||c.endsWith(".txt")||c.endsWith(".info")){let r=c.includes("cn")?"cn":c.includes("global")?"global":e;s.push(...Bn(l.content,r))}}return s}let a=vi(t.toString("utf8"));if(!a)return s;let o=i=>{if(Array.isArray(i)){let l=!1;for(let c of i)o(c)&&(l=!0);return l}if(i&&typeof i=="object"){for(let c of["accounts","auths","data","items","list","account_list","tokens","result"])if(c in i&&o(i[c]))return!0;let l=Rn(i,e);if(l)return s.push(l),!0}return!1};if(a.startsWith("[")||a.startsWith("{"))try{let i=JSON.parse(a);return o(i),s}catch{}for(let i of a.split(/\r?\n/)){let l=i.trim();if(!l||l.startsWith("http://")||l.startsWith("https://"))continue;if(l.startsWith("{")||l.startsWith("[")){try{let d=JSON.parse(l);o(d)}catch{}continue}if(l==="}"||l==="},"||l==="]"||l==="],"||/^"[^"]+"\s*:/.test(l))continue;let c="",r="";if(l.includes("----")){let d=l.split("----").map(u=>u.trim()).filter(Boolean);d.length>=2&&(c=d[0],r=d[1])}else if(l.includes("|")){let d=l.split("|").map(u=>u.trim()).filter(Boolean);d.length>=2&&(c=d[0],r=d[1])}else if(l.includes(":")&&!l.startsWith("http")){let d=l.indexOf(":");c=l.slice(0,d).trim(),r=l.slice(d+1).trim()}else r=l,c=l;if(r||c){let d=Rn({accessToken:c,refreshToken:r},e);d&&s.push(d)}}return s}async function Ti(n,e,t){try{let s=!!e.get(n.account.uid),a=!1;if(n.auth.refreshToken)try{await t.refreshToken(n),a=!0}catch{}let o=null;try{o=await t.fetchBalance(n),n.auth.realm==="cn"&&(!o||o.remain<=0)&&(await le(n).catch(()=>{}),o=await t.fetchBalance(n).catch(()=>o))}catch(i){if(!a)throw i}return o&&(n.balance=o),e.upsert(n),{existed:s,ok:!0,entry:{uid:n.account.uid,nickname:n.account.nickname,realm:n.auth.realm,remain:o?o.remain:void 0,ok:!0}}}catch(s){return{existed:!1,ok:!1,entry:{uid:n.account.uid,nickname:n.account.nickname,realm:n.auth.realm,ok:!1,error:s.message}}}}async function Pn(n,e,t,s="global"){let a=Bn(n,s),o=new Array(a.length),i=0,l=0,c=0,r=Math.min(5,Math.max(1,a.length)),d=0,u=async()=>{for(;d<a.length;){let p=d++,h=await Ti(a[p],e,t);o[p]=h.entry,h.ok?h.existed?l++:i++:c++}};return await Promise.all(Array.from({length:r},()=>u())),{ok:!0,total:a.length,imported:i,updated:l,failed:c,results:o}}function Ln(n){let t=n.getAll().map(s=>({name:`${s.auth?.realm||"global"}-${s.account.uid}.json`,content:JSON.stringify(s,null,2)}));return wi(t)}var Dn=`
  :root {
    --bg: #f4f7fb;
    --bg-card: #ffffff;
    --bg-soft: #f8fafc;
    --border: #dbe5f1;
    --border-strong: #93c5fd;
    --cyan: #2563eb;
    --cyan-dark: #1d4ed8;
    --emerald: #059669;
    --amber: #d97706;
    --magenta: #dc2626;
    --text: #0f172a;
    --text-dim: #64748b;
    --radius: 12px;
    --font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0; font-family: var(--font);
    background: radial-gradient(circle at 10% 10%, rgba(37,99,235,0.06), transparent 42%),
                radial-gradient(circle at 90% 15%, rgba(14,165,233,0.05), transparent 40%), var(--bg);
    color: var(--text); min-height: 100vh;
  }
  .topbar {
    display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
    padding: 12px 24px; border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(12px);
    position: sticky; top: 0; z-index: 50; box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 16px; color: #1e3a8a; }
  .brand-badge {
    padding: 3px 9px; border-radius: 999px; font-size: 11px;
    background: #eff6ff; border: 1px solid #bfdbfe; color: #2563eb; font-weight: 600;
  }
  .nav { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; }
  .nav-btn {
    background: transparent; border: 1px solid transparent; color: #475569;
    padding: 7px 12px; border-radius: 8px; cursor: pointer; font-size: 13px; font-weight: 500; transition: all 0.16s;
  }
  .nav-btn:hover { color: #2563eb; background: #f1f5f9; }
  .nav-btn.active {
    background: #eff6ff; border-color: #93c5fd; color: #2563eb; font-weight: 600;
    box-shadow: 0 1px 4px rgba(37, 99, 235, 0.1);
  }
  .container { max-width: 1300px; margin: 0 auto; padding: 20px 24px 64px; }
  .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-bottom: 18px; }
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 16px; margin-bottom: 18px; }
  .guide-card { border: 1px solid #dbe5f1; border-radius: 10px; padding: 12px; background: #f8fafc; transition: all 0.2s; }
  .guide-card:hover { border-color: #93c5fd; }
  .card {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 18px; box-shadow: 0 4px 16px rgba(15, 35, 75, 0.05); margin-bottom: 16px;
  }
  .card-title {
    font-size: 13px; font-weight: 600; color: #475569; margin-bottom: 10px;
    display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;
  }
  .kpi { font-size: 28px; font-weight: 700; color: #2563eb; }
  .kpi.green { color: #059669; }
  .kpi.pink { color: #0284c7; }
  .sub-row { font-size: 12px; color: var(--text-dim); margin-top: 6px; display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
  .toolbar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; align-items: center; }
  button.btn, a.btn {
    display: inline-flex; align-items: center; gap: 4px; text-decoration: none;
    background: #eff6ff; border: 1px solid #bfdbfe; color: #2563eb;
    padding: 7px 13px; border-radius: 8px; cursor: pointer; font-size: 12px; font-weight: 600; transition: all 0.15s;
  }
  button.btn:hover, a.btn:hover { background: #dbeafe; border-color: #93c5fd; transform: translateY(-1px); }
  button.btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }
  button.btn-green { background: #ecfdf5; border-color: #a7f3d0; color: #059669; }
  button.btn-green:hover { background: #d1fae5; }
  button.btn-pink { background: #fef2f2; border-color: #fecaca; color: #dc2626; }
  button.btn-pink:hover { background: #fee2e2; }
  button.btn-amber { background: #fffbeb; border-color: #fde68a; color: #d97706; }
  button.btn-amber:hover { background: #fef3c7; }
  button.btn-sm, a.btn-sm { padding: 4px 9px; font-size: 11px; }
  input, select, textarea {
    background: #ffffff; border: 1px solid #cbd5e1; color: var(--text);
    padding: 7px 10px; border-radius: 8px; font-size: 12px; font-family: inherit;
    line-height: 1.45; user-select: text; -webkit-user-select: text;
  }
  textarea { min-height: 64px; resize: vertical; }
  input:focus, select:focus, textarea:focus {
    outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #edf2f7; vertical-align: middle; }
  th { color: #64748b; font-weight: 600; background: #f8fafc; }
  .tag { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; }
  .tag-cn { background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; }
  .tag-global { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; }
  .tag-warn { background: #fffbeb; color: #d97706; border: 1px solid #fde68a; }
  .tag-err { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
  .hidden { display: none !important; }
  .modal-backdrop {
    position: fixed; inset: 0; background: rgba(15, 23, 42, 0.36); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; z-index: 200;
  }
  .modal {
    width: 600px; max-width: 94vw; max-height: 90vh; overflow-y: auto; background: #ffffff;
    border: 1px solid #bfdbfe; border-radius: 14px; padding: 20px; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.18);
  }
  .bar-chart { display: flex; align-items: flex-end; gap: 6px; height: 110px; padding-top: 12px; }
  .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end; }
  .bar-fill { width: 100%; background: linear-gradient(180deg, #2563eb, #93c5fd); border-radius: 4px 4px 0 0; min-height: 2px; }
  .bar-lbl { font-size: 10px; color: var(--text-dim); }
  .toast {
    position: fixed; bottom: 20px; right: 20px; background: #ffffff;
    border: 1px solid #93c5fd; color: #1e3a8a; padding: 10px 16px; border-radius: 10px;
    font-size: 12px; font-weight: 500; z-index: 300; box-shadow: 0 8px 24px rgba(37, 99, 235, 0.15);
  }
  pre.code {
    background: #f8fafc; border: 1px solid #dbe5f1; border-radius: 8px; padding: 12px;
    overflow-x: auto; font-size: 11px; color: #1e3a8a; font-family: Consolas, Monaco, monospace;
  }
  .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
  .form-field { display: flex; flex-direction: column; gap: 5px; font-size: 12px; }
  .form-field label { color: #475569; font-weight: 500; }
`;function On(n={}){let e=n.port||7863,t=n.version||te;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WorkBuddy 2API \u670D\u52A1\u95E8\u6237 \u2014 DSH Gateway</title>
  <style>${Dn}</style>
</head>
<body>
  <div class="topbar">
    <div class="brand">
      <span>\u26A1 WORKBUDDY 2API</span>
      <span class="brand-badge">PORTAL v${t} \xB7 :${e}</span>
    </div>
    <div class="nav">
      <a class="btn btn-sm" href="/console">\u8FDB\u5165\u7BA1\u7406\u63A7\u5236\u53F0 \u2197</a>
    </div>
  </div>
  <div class="container">
    <div class="card">
      <div class="card-title">
        <span>\u670D\u52A1\u5B9E\u65F6\u8FD0\u884C\u603B\u89C8</span>
        <button class="btn btn-sm" onclick="loadPublic()">\u21BB \u5237\u65B0\u72B6\u6001</button>
      </div>
      <div class="grid-3" id="portalSummary">\u52A0\u8F7D\u4E2D...</div>
    </div>
    <div class="card">
      <div class="card-title"><span>\u53EF\u7528\u6A21\u578B\u4E0E\u5B98\u65B9\u500D\u7387\u6E05\u5355</span><span id="portalModelCount"></span></div>
      <div style="max-height:480px;overflow:auto">
        <table>
          <thead><tr><th>\u6A21\u578B ID</th><th>\u500D\u7387</th><th>\u533A\u670D</th><th>\u4E0A\u4E0B\u6587</th><th>\u80FD\u529B</th></tr></thead>
          <tbody id="portalModelsTbody"></tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><span>API \u5FEB\u901F\u63A5\u5165</span></div>
      <div id="portalGuide" class="grid-2" style="margin-bottom:0"></div>
    </div>
  </div>
  <script>
    function esc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    async function loadPublic() {
      const r = await fetch('/plugins/dsh-workbuddy2api/public/status');
      const d = await r.json();
      const cn = d.realm_totals?.cn || {};
      const gl = d.realm_totals?.global || {};
      document.getElementById('portalSummary').innerHTML = [
        { t: '\u5168\u6C60\u5065\u5EB7\u8D26\u53F7', v: (d.healthy || 0) + ' / ' + (d.total || 0), s: '\u51B7\u5374: ' + (d.cooling || 0) + ' \xB7 \u5728\u9014\u5360\u6EE1: ' + (d.in_flight_full || 0), c: '' },
        { t: '\u56FD\u5185\u7248 (CN) \u53EF\u7528\u5EA6', v: (cn.healthy || 0) + ' / ' + (cn.total || 0), s: '\u4ECA\u65E5\u5168\u6C60\u8BF7\u6C42 ' + (d.today?.requests || 0) + ' \u6B21', c: 'green' },
        { t: '\u56FD\u9645\u7248 (Global) \u53EF\u7528\u5EA6', v: (gl.healthy || 0) + ' / ' + (gl.total || 0), s: '\u5DF2\u53D1\u73B0\u52A8\u6001\u6A21\u578B ' + (d.discoveredModels || 0) + ' \u4E2A', c: 'pink' }
      ].map(x => '<div class="card" style="margin:0"><div class="card-title"><span>' + x.t + '</span></div><div class="kpi ' + x.c + '">' + x.v + '</div><div class="sub-row">' + x.s + '</div></div>').join('');
      const ms = d.models || [];
      document.getElementById('portalModelCount').textContent = '\u5171 ' + ms.length + ' \u4E2A\u516C\u5F00\u6A21\u578B';
      document.getElementById('portalModelsTbody').innerHTML = ms.map(m => {
        const caps = [];
        if (m.supports_images) caps.push('\u89C6\u89C9');
        if (m.supports_reasoning) caps.push('\u601D\u8003');
        if (m.supports_tool_call) caps.push('\u5DE5\u5177');
        return '<tr><td><strong>' + esc(m.id) + '</strong></td><td><span class="tag ' + (m.is_free ? 'tag-cn' : 'tag-global') + '">' + esc(m.billing_rate || m.credits || '-') + '</span></td><td>' + esc(m.realm || 'auto') + '</td><td>' + Math.round((m.context_length || 200000) / 1000) + 'k</td><td>' + (caps.join(' \xB7 ') || '\u6587\u672C') + '</td></tr>';
      }).join('');
      const base = location.origin;
      document.getElementById('portalGuide').innerHTML = [
        { t: 'OpenAI Chat \u7AEF\u70B9', u: base + '/v1', d: '\u9002\u7528 Cline / Cherry Studio / Roo Code' },
        { t: 'Claude Code (Anthropic)', u: base, d: '\u8BBE\u7F6E ANTHROPIC_BASE_URL=' + base },
        { t: 'OpenAI Responses (Codex)', u: base + '/v1/responses', d: '\u517C\u5BB9 Codex CLI \u539F\u751F\u4EA4\u4E92' },
        { t: '\u7F51\u5173\u5065\u5EB7\u63A2\u9488', u: base + '/healthz', d: '\u89C6\u9891\u751F\u6210\u63A5\u53E3: ' + base + '/v1/videos/generations' }
      ].map(g => '<div style="border:1px solid #dbe5f1;border-radius:8px;padding:10px;background:#f8fafc"><div style="font-weight:600;font-size:12px;color:#1e3a8a">' + g.t + '</div><div style="font-family:Consolas,monospace;font-size:11px;color:#2563eb;margin:4px 0">' + esc(g.u) + '</div><div style="font-size:11px;color:#64748b">' + esc(g.d) + '</div></div>').join('');
    }
    loadPublic();
  </script>
</body>
</html>`}function Gt(n={}){let e=n.port||7863;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WorkBuddy 2API Console \u2014 DSH \u9AD8\u53EF\u7528\u7F51\u5173</title>
  <style>${Dn}</style>
</head>
<body>
  <div class="topbar">
    <div class="brand">
      <span>\u26A1 WORKBUDDY 2API</span>
      <span class="brand-badge" id="gatewayBadge">ONLINE v${te} :${e}</span>
      <span id="userBadge" class="tag tag-cn hidden"></span>
    </div>
    <div class="nav">
      <button class="nav-btn active" onclick="switchTab('pool')">\u8D26\u53F7\u6C60\u603B\u89C8</button>
      <button class="nav-btn" onclick="switchTab('models')">\u6A21\u578B &amp; \u500D\u7387</button>
      <button class="nav-btn" onclick="switchTab('playground')">\u5728\u7EBF\u8C03\u8BD5 &amp; \u6D41\u6C34</button>
      <button class="nav-btn" onclick="switchTab('usage')">\u7528\u91CF\u4E0E\u6263\u8D39</button>
      <button class="nav-btn" onclick="switchTab('welfare')">\u732B\u732B &amp; \u798F\u5229 &amp; \u9080\u8BF7</button>
      <button class="nav-btn" onclick="switchTab('tasks')">\u6210\u957F\u4EFB\u52A1</button>
      <button class="nav-btn" onclick="switchTab('settings')">\u5B89\u5168 \xB7 \u544A\u8B66 \xB7 \u7528\u6237 \xB7 DSH</button>
      <a class="btn btn-sm" href="#" onclick="openExternalUrl(getApiOrigin() + '/portal');return false;">\u95E8\u6237 \u2197</a>
      <button id="logoutBtn" class="btn btn-sm btn-pink hidden" onclick="doLogout()">\u9000\u51FA</button>
    </div>
  </div>

  <div class="container">
    <!-- TAB 1: POOL -->
    <div id="tab-pool">
      <div class="grid-3" id="realmSummaryCards"></div>

      <div class="toolbar">
        <button class="btn btn-green" onclick="startOAuth('cn')">+ \u56FD\u5185\u7248 OAuth</button>
        <button class="btn" onclick="startOAuth('global')">+ \u56FD\u9645\u7248 OAuth</button>
        <button class="btn" onclick="openAddTokenModal()">+ \u7C98\u8D34 Token \u6DFB\u52A0</button>
        <button class="btn" onclick="openImportModal()">\u6279\u91CF / ZIP \u5BFC\u5165</button>
        <button class="btn" onclick="exportZip()">\u5BFC\u51FA ZIP \u5907\u4EFD</button>
        <button class="btn btn-green" onclick="batchCheckin()">\u5168\u6C60\u6BCF\u65E5\u7B7E\u5230</button>
        <button class="btn" onclick="batchTrial()">\u56FD\u9645\u7248\u6279\u91CF\u9886Trial</button>
        <button class="btn btn-amber" onclick="refreshAllTokens()">\u5237\u65B0\u5168\u90E8 Token</button>
        <button class="btn btn-pink" onclick="clearAllCooldowns()">\u6E05\u9664\u7194\u65AD</button>
        <button class="btn" onclick="openOverviewModal('balance')">\u4F59\u989D\u603B\u89C8</button>
        <button class="btn" onclick="openOverviewModal('packs')">\u79EF\u5206\u5305\u603B\u89C8</button>
        <button class="btn" onclick="loadStatus(true)">\u21BB \u6781\u901F\u5237\u65B0</button>
      </div>

      <div class="card">
        <div class="card-title">
          <span>\u8D26\u53F7\u6C60\u5B9E\u65F6\u8C03\u5EA6\u4E0E\u5065\u5EB7\u770B\u677F</span>
          <span id="poolCountInfo"></span>
        </div>
        <div style="overflow-x:auto">
          <table>
            <thead>
              <tr>
                <th>\u8D26\u53F7</th>
                <th>\u533A\u670D</th>
                <th>\u5B9E\u65F6\u79EF\u5206</th>
                <th>\u5305\u6784\u6210</th>
                <th>\u7B7E\u5230/\u5065\u5EB7\u72B6\u6001</th>
                <th>\u5E76\u53D1</th>
                <th>\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody id="accountsTbody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 2: MODELS & RATES -->
    <div id="tab-models" class="hidden">
      <div class="toolbar">
        <button class="btn btn-green" onclick="discoverModels()">\u{1F50D} \u540C\u6B65\u4E0A\u6E38\u5B9E\u65F6\u500D\u7387\u76EE\u5F55</button>
        <button class="btn" onclick="saveModelsConfig()">\u{1F4BE} \u4FDD\u5B58\u8DEF\u7531 \xB7 \u8FC7\u6EE4 \xB7 \u522B\u540D</button>
        <select id="modelFilterMode" onchange="renderModelsTable()">
          <option value="free" selected>\u{1F381} \u4EC5\u514D\u8D39\u53EF\u7528 (x0.00)</option>
          <option value="usable">\u2705 \u5168\u90E8\u53EF\u7528\uFF08\u542B\u6536\u8D39\uFF09</option>
          <option value="all">\u5168\u90E8\u6A21\u578B</option>
          <option value="low">\u{1F48E} \u8D85\u4F4E\u500D\u7387 (\u22640.2x)</option>
          <option value="cn">\u{1F1E8}\u{1F1F3} \u56FD\u5185\u7248 (CN)</option>
          <option value="global">\u{1F310} \u56FD\u9645\u7248 (Global)</option>
          <option value="reasoning">\u{1F9E0} \u652F\u6301\u601D\u8003</option>
        </select>
        <input id="modelSearch" placeholder="\u641C\u7D22\u6A21\u578B ID / \u63CF\u8FF0..." oninput="renderModelsTable()" style="min-width:180px" />
        <label style="font-size:12px"><input type="checkbox" id="autoFreeToggle" /> \u5F00\u653E auto-free \u865A\u62DF\u514D\u8D39\u6C60</label>
      </div>
      <div class="grid-2" style="grid-template-columns: 1.55fr 1fr;">
        <div class="card">
          <div class="card-title"><span>\u4E0A\u6E38\u6A21\u578B\u4E0E\u5B9E\u65F6\u79EF\u5206\u500D\u7387\u76EE\u5F55\uFF08\u7A7A\u52FE\u9009\u8868\u793A\u5168\u90E8\u653E\u884C\uFF09</span><span id="modelCountLabel"></span></div>
          <div style="max-height:540px;overflow:auto">
            <table>
              <thead><tr><th>\u542F\u7528</th><th>\u6A21\u578B ID / \u8BF4\u660E</th><th>\u500D\u7387</th><th>\u80FD\u529B &amp; \u601D\u8003\u6863\u4F4D</th><th>\u533A\u670D</th><th>\u4E0A\u4E0B\u6587</th><th>\u64CD\u4F5C</th></tr></thead>
              <tbody id="modelsTbody"></tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">
            <span>auto-free \u4F18\u5148\u7EA7 / \u6545\u969C\u8F6C\u79FB\u8DEF\u7531 / \u6A21\u578B\u522B\u540D</span>
            <button class="btn btn-sm" onclick="addClaudePresetAliases()">+ Claude Code \u5E38\u7528\u6620\u5C04</button>
          </div>
          <div class="form-field" style="margin-bottom:10px">
            <label>auto-free \u667A\u80FD\u514D\u8D39\u8DEF\u7531\u987A\u5E8F (\u9017\u53F7\u5206\u9694):</label>
            <input id="freeModelsInput" />
          </div>

          <div style="border-top:1px solid #edf2f7;padding-top:10px;margin-bottom:10px">
            <div style="font-size:12px;font-weight:600;color:#475569;margin-bottom:6px">\u6545\u969C\u8F6C\u79FB\u8DEF\u7531\u7EC4 (\u5982 fast \u2794 \u4E3B\u6A21\u578B \u2192 \u5907\u9009\u6A21\u578B)</div>
            <div id="routesVisualList" style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px"></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <input id="newRouteName" placeholder="\u7EC4\u540D\u5982 fast" style="width:110px" />
              <input id="newRouteTargets" placeholder="\u5019\u9009\u6A21\u578B\u9017\u53F7\u5206\u9694\u5982 cn:deepseek-v4.1-flash, global:hy4free" style="flex:1;min-width:160px" />
              <button class="btn btn-sm btn-green" onclick="addVisualRoute()">+ \u6DFB\u52A0\u8DEF\u7531\u7EC4</button>
            </div>
          </div>

          <div style="border-top:1px solid #edf2f7;padding-top:10px;margin-bottom:10px">
            <div style="font-size:12px;font-weight:600;color:#475569;margin-bottom:6px">\u5BA2\u6237\u7AEF\u6A21\u578B\u522B\u540D\u6620\u5C04 (\u6536\u5230\u5DE6\u4FA7\u540D\u79F0\u81EA\u52A8\u8F6C\u53D1\u5230\u53F3\u4FA7\u771F\u5B9E\u6A21\u578B)</div>
            <div id="aliasesVisualList" style="display:flex;flex-direction:column;gap:6px;max-height:210px;overflow-y:auto;margin-bottom:8px"></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <input id="newAliasFrom" placeholder="\u5BA2\u6237\u7AEF\u8BF7\u6C42\u540D\u5982 claude-sonnet-4-6" style="flex:1;min-width:130px" />
              <input id="newAliasTo" placeholder="\u6620\u5C04\u5230\u771F\u5B9E\u6A21\u578B\u5982 global:gpt-6.1-sol" style="flex:1;min-width:130px" />
              <button class="btn btn-sm btn-green" onclick="addVisualAlias()">+ \u6DFB\u52A0\u522B\u540D</button>
            </div>
          </div>

          <details style="font-size:11px;color:var(--text-dim)">
            <summary style="cursor:pointer;user-select:none">\u9AD8\u7EA7 JSON \u539F\u6587\u89C6\u56FE (\u81EA\u52A8\u540C\u6B65)</summary>
            <div class="form-field" style="margin-top:8px">
              <label>modelRoutes JSON:</label>
              <textarea id="modelRoutesTextarea" rows="4" oninput="syncVisualFromJson()"></textarea>
            </div>
            <div class="form-field" style="margin-top:6px">
              <label>aliases JSON:</label>
              <textarea id="aliasesTextarea" rows="5" oninput="syncVisualFromJson()"></textarea>
            </div>
          </details>
        </div>
      </div>
    </div>

    <!-- TAB 3: PLAYGROUND & LIVE LOGS -->
    <div id="tab-playground" class="hidden">
      <div class="grid-2">
        <div class="card">
          <div class="card-title"><span>\u{1F9EA} \u5728\u7EBF\u5BF9\u8BDD\u6D4B\u8BD5 (\u652F\u6301\u56FE\u7247/\u6587\u672C\u9644\u4EF6)</span><span id="pgStatsBadge" class="tag tag-global">\u5C31\u7EEA</span></div>
          <div class="form-grid" style="margin-bottom:10px">
            <div class="form-field">
              <label>\u9009\u62E9\u6D4B\u8BD5\u6A21\u578B (\u9644\u5E26\u5B9E\u65F6\u500D\u7387):</label>
              <select id="pgModelSelect"></select>
            </div>
            <div class="form-field">
              <label>\u601D\u8003\u5F3A\u5EA6 (reasoning_effort):</label>
              <select id="pgEffortSelect">
                <option value="">\u9ED8\u8BA4</option>
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
                <option value="xhigh">xhigh</option>
                <option value="max">max</option>
              </select>
            </div>
          </div>
          <div class="form-field" style="margin-bottom:8px">
            <label>\u6D4B\u8BD5\u63D0\u793A\u8BCD:</label>
            <textarea id="pgPromptInput" rows="3" placeholder="\u4F60\u597D\uFF0C\u8BF7\u7528\u4E00\u53E5\u8BDD\u4ECB\u7ECD\u4F60\u81EA\u5DF1"></textarea>
          </div>
          <div class="toolbar" style="margin-bottom:10px">
            <input type="file" id="pgFileInput" accept="image/*,.txt,.md,.json,.js,.py,.go" onchange="handlePgFile(event)" style="max-width:210px" />
            <span id="pgAttachBadge" class="tag tag-cn hidden"></span>
            <button id="pgAttachClear" class="btn btn-sm btn-pink hidden" onclick="clearPgAttachment()">\u6E05\u9664\u9644\u4EF6</button>
            <label style="font-size:12px"><input type="checkbox" id="pgStreamChk" checked /> \u6D41\u5F0F SSE</label>
            <button class="btn btn-green" onclick="runPlayground()">\u{1F680} \u53D1\u9001\u6D4B\u8BD5</button>
          </div>
          <pre class="code" id="pgOutputBox" style="min-height:140px;max-height:320px;white-space:pre-wrap">\u7B49\u5F85\u53D1\u9001\u6D4B\u8BD5...</pre>
        </div>

        <div class="card">
          <div class="card-title">
            <span>\u{1F4E1} \u5728\u9014\u5E76\u53D1 &amp; \u6700\u8FD1\u8BF7\u6C42\u5B9E\u65F6\u6D41\u6C34</span>
            <button class="btn btn-sm" onclick="loadLogs()">\u21BB \u5237\u65B0\u6D41\u6C34</button>
          </div>
          <div id="inFlightBox" class="sub-row" style="margin-bottom:10px">\u5F53\u524D\u65E0\u5728\u9014\u8BF7\u6C42</div>
          <div style="max-height:380px;overflow:auto">
            <table>
              <thead><tr><th>\u65F6\u95F4</th><th>\u6A21\u578B</th><th>\u500D\u7387</th><th>\u8D26\u53F7</th><th>\u72B6\u6001</th><th>TTFB/Tokens/\u901F\u7387</th><th>\u6263\u8D39</th></tr></thead>
              <tbody id="logsTbody"></tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 4: USAGE & CREDIT BREAKDOWN -->
    <div id="tab-usage" class="hidden">
      <div class="toolbar">
        <label style="font-size:12px;color:#475569">\u6309\u5386\u53F2\u65E5\u671F\u67E5\u770B:</label>
        <select id="usageDateSelect" onchange="loadUsage(this.value)"></select>
        <button class="btn" onclick="loadUsage()">\u21BB \u5237\u65B0\u7EDF\u8BA1</button>
        <button class="btn btn-pink" onclick="resetUsage()">\u6E05\u7A7A\u672C\u5730\u7528\u91CF\u8D26\u672C</button>
      </div>
      <div class="grid-3" id="usageSummaryCards"></div>
      <div class="grid-2">
        <div class="card">
          <div class="card-title"><span>\u8FD1 7 \u5929\u8BF7\u6C42\u4E0E Token \u8D70\u52BF</span></div>
          <div class="bar-chart" id="chart7d"></div>
        </div>
        <div class="card">
          <div class="card-title"><span>\u9009\u4E2D\u65E5 24 \u5C0F\u65F6\u70ED\u5EA6\u5206\u5E03</span></div>
          <div class="bar-chart" id="chart24h"></div>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><span>\u{1F4CA} \u6309\u6A21\u578B\u500D\u7387\u3001\u7F13\u5B58\u547D\u4E2D\u4E0E\u5B9E\u6D4B\u6263\u8D39\u6392\u884C</span></div>
        <div style="overflow-x:auto">
          <table>
            <thead>
              <tr>
                <th>\u6A21\u578B</th>
                <th>\u5B98\u65B9\u500D\u7387</th>
                <th>\u8BF7\u6C42 (\u6210\u529F/\u5931\u8D25)</th>
                <th>\u8F93\u5165/\u8F93\u51FA Token</th>
                <th>\u7F13\u5B58\u547D\u4E2D\u7387</th>
                <th>\u7D2F\u8BA1\u6263\u8D39</th>
                <th>\u5747\u8017 / 1k\u5355\u4EF7</th>
                <th>\u5747TTFB / \u541E\u5410</th>
              </tr>
            </thead>
            <tbody id="usageModelsTbody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 5: WELFARE & TRAVEL & INVITE -->
    <div id="tab-welfare" class="hidden">
      <div class="toolbar">
        <select id="welfareUidSelect" onchange="loadWelfareAndInvite()"></select>
        <button class="btn btn-green" onclick="batchClaimAll()">\u{1F381} \u5168\u53F7\u4E00\u952E\u5403\u6EE1\u798F\u5229</button>
        <button class="btn" onclick="batchRunTravel()">\u{1F431} \u5168\u53F7\u5DE1\u68C0\u732B\u732B\u65C5\u884C</button>
        <button class="btn btn-amber" onclick="singleCheckin()">\u{1F4C5} \u5F53\u524D\u53F7\u6BCF\u65E5\u7B7E\u5230</button>
        <button class="btn" onclick="claimGiftAndComp()">\u{1F389} \u9886\u65B0\u624B\u793C/\u8865\u507F</button>
        <button class="btn" onclick="drawLottery()">\u{1F3B0} \u8FDE\u767B\u62BD\u4E00\u6B21</button>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="card-title">
            <span>\u{1F431} \u732B\u732B\u65C5\u884C\u7BA1\u5BB6</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn btn-sm btn-green hidden" id="btnAdoptCat" onclick="adoptCat()">+ \u9886\u517B\u5C0F\u732B(+300\u5206)</button>
              <button class="btn btn-sm btn-amber hidden" id="btnClaimCat" onclick="claimCatReward()">\u{1F381} \u9886\u53D6\u5230\u7AD9\u5956\u52B1</button>
              <button class="btn btn-sm" onclick="runSingleTravel()">\u26A1 \u5355\u53F7\u81EA\u52A8\u8DD1</button>
            </div>
          </div>
          <div id="travelVisualBox" style="font-size:12px;line-height:1.7;margin-bottom:10px">\u9009\u62E9\u56FD\u5185\u7248\u8D26\u53F7\u67E5\u770B\u732B\u732B\u72B6\u6001...</div>
          <div style="display:flex;gap:6px;align-items:center;border-top:1px solid #edf2f7;padding-top:10px">
            <label style="font-size:11px;color:#475569">\u76EE\u7684\u5730:</label>
            <select id="travelLocSelect" style="flex:1">
              <option value="4">\u5730\u70B9 4 \xB7 \u53E4\u9547\u5BA2\u6808 (\u63A8\u8350)</option>
              <option value="1">\u5730\u70B9 1 \xB7 \u68EE\u6797\u8425\u5730</option>
              <option value="2">\u5730\u70B9 2 \xB7 \u6D77\u6EE8\u706F\u5854</option>
              <option value="3">\u5730\u70B9 3 \xB7 \u96EA\u5C71\u6728\u5C4B</option>
            </select>
            <button class="btn btn-sm" onclick="departTravel()">\u6D3E\u51FA\u65C5\u884C</button>
          </div>
        </div>
        <div class="card">
          <div class="card-title">
            <span>\u{1F381} \u4E13\u5C5E\u9080\u8BF7\u4E0E\u53D7\u9080\u7ED1\u5B9A (v2)</span>
            <button class="btn btn-sm" onclick="loadWelfareAndInvite()">\u21BB \u5237\u65B0</button>
          </div>
          <div id="inviteBox" style="font-size:12px;line-height:1.8;margin-bottom:10px">\u52A0\u8F7D\u4E2D...</div>
          <div style="display:flex;gap:8px;margin-top:8px">
            <input id="bindInviteInput" placeholder="\u8F93\u5165\u63A8\u8350\u4EBA\u9080\u8BF7\u7801\u6216\u5B8C\u6574\u9080\u8BF7\u94FE\u63A5\u7ED1\u5B9A" style="flex:1" />
            <button class="btn btn-green btn-sm" onclick="bindInvite()">\u7ACB\u5373\u7ED1\u5B9A</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>\u{1F525} \u8FDE\u767B\u91CC\u7A0B\u7891 \xB7 \u8865\u7B7E\u5361 \xB7 \u62BD\u5956\u6B21\u6570</span>
          <button class="btn btn-sm" onclick="runMakeupCard()">\u{1FA79} \u68C0\u67E5\u5E76\u7528\u8865\u7B7E\u5361</button>
        </div>
        <div id="streakVisualBox" style="font-size:12px">\u52A0\u8F7D\u4E2D...</div>
      </div>

      <div class="card">
        <div class="card-title"><span>\u{1F4CB} \u64CD\u4F5C\u6267\u884C\u7ED3\u679C\u660E\u7EC6</span><span id="welfareSummaryBadge" class="tag tag-global">\u5C31\u7EEA</span></div>
        <div id="welfareResultBox" style="font-size:12px;color:var(--text-dim)">\u70B9\u51FB\u4E0A\u65B9\u4EFB\u610F\u64CD\u4F5C\u6309\u94AE\u540E\uFF0C\u5C06\u5728\u6B64\u5C55\u793A\u6E05\u6670\u7684\u7ED3\u679C\u6C47\u603B\u4E0E\u5404\u8D26\u53F7\u660E\u7EC6\u3002</div>
      </div>
    </div>

    <!-- TAB 6: GROWTH TASKS -->
    <div id="tab-tasks" class="hidden">
      <div class="toolbar">
        <select id="tasksUidSelect" onchange="loadTasks()"></select>
        <button class="btn btn-green" onclick="runTasks(false)">\u26A1 \u4E00\u952E\u70B9\u4EAE\u5E76\u6536\u5272\u6210\u957F\u4EFB\u52A1</button>
        <button class="btn btn-amber" onclick="runTasks(true)">\u{1F310} \u5168\u53F7\u81EA\u52A8\u6210\u957F\u4EFB\u52A1</button>
        <button class="btn" onclick="runSchoolActivity(false)">\u{1F3EB} \u5F00\u5B66\u5B63\u4EFB\u52A1+\u8F6C\u76D8(\u5355\u53F7)</button>
        <button class="btn btn-green" onclick="runSchoolActivity(true)">\u{1F393} \u5168\u53F7\u5F00\u5B66\u5B63\u62BD\u5956</button>
        <button class="btn" onclick="runNightCat()">\u{1F989} \u6DF1\u591C\u732B\u732B(23-08\u70B9)</button>
        <button class="btn" onclick="loadTasks()">\u21BB \u5237\u65B0\u4EFB\u52A1</button>
      </div>
      <div class="card">
        <div class="card-title">
          <span>\u{1F393} \u5F00\u5B66\u5B63\u6D3B\u52A8 (school_open_day_2026) &amp; \u5927\u8F6C\u76D8\u62BD\u5956</span>
          <span id="schoolStatusBadge" class="tag tag-global">\u68C0\u6D4B\u4E2D...</span>
        </div>
        <div id="schoolVisualBox" style="font-size:12px;color:var(--text-dim)">\u9009\u62E9\u56FD\u5185\u7248\u8D26\u53F7\u540E\u81EA\u52A8\u663E\u793A\u5F00\u5B66\u5B63\u4EFB\u52A1\u8FDB\u5EA6\u3001\u5927\u8F6C\u76D8\u6B21\u6570\u53CA\u62BD\u5956\u6536\u83B7\u3002</div>
      </div>
      <div class="card">
        <div class="card-title"><span>\u{1F4CB} \u5168\u81EA\u52A8\u6210\u957F\u79EF\u5206\u4EFB\u52A1\u6E05\u5355 (\u652F\u6301\u8FDB/\u9886\u5956\u72B6\u6001\u5B9E\u65F6\u6838\u5BF9)</span><span id="tasksSummary"></span></div>
        <div id="tasksList"></div>
      </div>
    </div>

    <!-- TAB 7: SECURITY, ALERTS, USERS, SCHEDULE & DSH SETTINGS -->
    <div id="tab-settings" class="hidden">
      <div class="card">
        <div class="card-title"><span>\u7F51\u5173\u6838\u5FC3\u53C2\u6570\u4E0E\u81EA\u52A8\u5316\u7B56\u7565</span><button class="btn btn-green btn-sm" onclick="saveConfig()">\u{1F4BE} \u4FDD\u5B58\u6838\u5FC3\u53C2\u6570</button></div>
        <div class="form-grid">
          <div class="form-field"><label>\u7F51\u5173\u9274\u6743 API Key (\u7559\u7A7A\u4E0D\u6821\u9A8C):</label><input id="cfgApiKey" placeholder="sk-..." /></div>
          <div class="form-field"><label>HTTP \u4EE3\u7406 (\u5982 http://127.0.0.1:7890):</label><input id="cfgProxy" placeholder="\u7559\u7A7A\u76F4\u8FDE" /></div>
          <div class="form-field"><label>\u56FD\u5185\u7248 CN \u5355\u53F7\u6700\u5927\u5E76\u53D1:</label><input id="cfgMaxCN" type="number" min="1" max="20" /></div>
          <div class="form-field"><label>\u56FD\u9645\u7248 Global \u5355\u53F7\u6700\u5927\u5E76\u53D1:</label><input id="cfgMaxGlobal" type="number" min="1" max="20" /></div>
          <div class="form-field"><label>\u6392\u961F\u7B49\u5F85\u8D85\u65F6 (ms):</label><input id="cfgQueueTimeout" type="number" min="0" max="60000" /></div>
          <div class="form-field"><label>\u6D41\u5F0F\u7A7A\u95F2\u65AD\u8FDE\u8D85\u65F6 (ms):</label><input id="cfgIdleTimeout" type="number" min="10000" max="600000" /></div>
          <div class="form-field">
            <label>System Prompt \u6CE8\u5165\u6A21\u5F0F:</label>
            <select id="cfgPromptMode">
              <option value="none">\u5173\u95ED (\u4FDD\u6301\u539F\u6837)</option>
              <option value="append">\u8FFD\u52A0\u5230\u672B\u5C3E (append)</option>
              <option value="replace">\u5168\u5C40\u66FF\u6362 (replace)</option>
            </select>
          </div>
          <div class="form-field"><label>X-Device-Token \u6587\u4EF6\u8DEF\u5F84 (\u53EF\u9009):</label><input id="cfgDeviceToken" placeholder="~/.dsh/device_token" /></div>
        </div>
        <div class="form-field" style="margin-top:10px">
          <label>System Prompt \u81EA\u5B9A\u4E49\u6587\u672C:</label>
          <textarea id="cfgPromptText" rows="2"></textarea>
        </div>
        <div class="toolbar" style="margin-top:10px;margin-bottom:0">
          <label><input type="checkbox" id="cfgAutoCheckin" /> \u81EA\u52A8\u798F\u5229/\u7B7E\u5230</label>
          <label><input type="checkbox" id="cfgAutoTravel" /> \u81EA\u52A8\u732B\u732B\u65C5\u884C</label>
          <label><input type="checkbox" id="cfgAutoTasks" /> \u81EA\u52A8\u6210\u957F\u4EFB\u52A1</label>
          <label><input type="checkbox" id="cfgAutoRefresh" /> 5\u5206\u949F Token \u4FDD\u6D3B</label>
          <label><input type="checkbox" id="cfgPortalHome" /> \u9996\u9875(/)\u8BBE\u4E3A\u516C\u5F00\u95E8\u6237 (/console \u8FDB\u540E\u53F0)</label>
        </div>
      </div>

      <div class="grid-2">
        <!-- \u5B9A\u65F6\u5C0F\u65F6\u6392\u7A0B -->
        <div class="card">
          <div class="card-title"><span>\u23F0 CST \u6574\u70B9\u81EA\u52A8\u5316\u6392\u7A0B\u5C0F\u65F6</span><button class="btn btn-green btn-sm" onclick="saveScheduleConfig()">\u4FDD\u5B58\u6392\u7A0B</button></div>
          <div class="form-grid">
            <div class="form-field"><label>\u7B7E\u5230\u798F\u5229\u5C0F\u65F6 (\u9017\u53F7):</label><input id="schCheckin" placeholder="9, 21" /></div>
            <div class="form-field"><label>\u732B\u732B\u65C5\u884C\u5C0F\u65F6 (\u9017\u53F7):</label><input id="schTravel" placeholder="9, 21" /></div>
            <div class="form-field"><label>\u6210\u957F\u4EFB\u52A1\u5C0F\u65F6 (\u9017\u53F7):</label><input id="schTasks" placeholder="11" /></div>
            <div class="form-field"><label>\u5F00\u5B66\u5B63\u6D3B\u52A8\u5C0F\u65F6 (\u9017\u53F7):</label><input id="schSchool" placeholder="12" /></div>
            <div class="form-field"><label>\u6DF1\u591C\u732B\u732B\u5C0F\u65F6 (23-08):</label><input id="schCat" placeholder="1" /></div>
            <div class="form-field"><label>\u5168\u6C60\u4FDD\u6D3B\u5C0F\u65F6 (\u9017\u53F7):</label><input id="schKeepalive" placeholder="22" /></div>
          </div>
        </div>

        <!-- \u63A7\u5236\u53F0\u5BC6\u7801\u4E0E\u7248\u672C\u81EA\u68C0 -->
        <div class="card">
          <div class="card-title"><span>\u{1F510} \u63A7\u5236\u53F0\u8BBF\u95EE\u5BC6\u7801 &amp; \u7248\u672C\u68C0\u6D4B</span><span id="pwStatusBadge" class="tag tag-cn">\u514D\u5BC6\u5355\u673A\u6A21\u5F0F</span></div>
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input id="cfgWebPassword" type="password" placeholder="\u8F93\u5165\u65B0\u63A7\u5236\u53F0\u5BC6\u7801 (\u7559\u7A7A\u70B9\u51FB\u4FDD\u5B58\u5219\u6E05\u9664\u5BC6\u7801)" style="flex:1" />
            <button class="btn btn-amber btn-sm" onclick="saveWebPassword()">\u8BBE\u7F6E/\u6E05\u9664\u5BC6\u7801</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #edf2f7;padding-top:10px">
            <span id="updateInfoSpan" style="font-size:12px;color:#475569">\u5F53\u524D\u7248\u672C: v${te} (${ot})</span>
            <button class="btn btn-sm" onclick="checkUpdate()">\u68C0\u67E5 GitHub \u65B0\u7248\u672C</button>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <!-- IP \u767D\u540D\u5355 -->
        <div class="card">
          <div class="card-title"><span>\u{1F6E1}\uFE0F IP / CIDR \u8BBF\u95EE\u767D\u540D\u5355</span><button class="btn btn-green btn-sm" onclick="saveIPWhitelist()">\u4FDD\u5B58\u767D\u540D\u5355</button></div>
          <div class="toolbar" style="margin-bottom:8px">
            <label><input type="checkbox" id="ipWlEnabled" /> \u542F\u7528\u767D\u540D\u5355\u6821\u9A8C</label>
            <label><input type="checkbox" id="ipWlLocal" checked /> \u59CB\u7EC8\u653E\u884C\u672C\u673A\u56DE\u73AF (127.0.0.1/::1)</label>
            <button class="btn btn-sm" onclick="addClientIP()">+ \u6DFB\u52A0\u5F53\u524D\u8BBF\u95EE IP</button>
          </div>
          <div id="ipRuntimeInfo" class="sub-row" style="margin-bottom:8px">\u5F53\u524D\u6765\u8BBF IP: -</div>
          <textarea id="ipWlList" rows="3" placeholder="\u6BCF\u884C\u6216\u9017\u53F7\u5206\u9694 IP / CIDR\uFF0C\u5982: 192.168.1.0/24, 10.0.0.5" style="width:100%"></textarea>
        </div>

        <!-- Webhook \u544A\u8B66 -->
        <div class="card">
          <div class="card-title">
            <span>\u{1F514} \u591A\u901A\u9053 Webhook \u98CE\u63A7\u544A\u8B66</span>
            <div style="display:flex;gap:6px">
              <button class="btn btn-amber btn-sm" onclick="testAlerts()">\u53D1\u9001\u6D4B\u8BD5\u544A\u8B66</button>
              <button class="btn btn-green btn-sm" onclick="saveAlerts()">\u4FDD\u5B58\u544A\u8B66</button>
            </div>
          </div>
          <div class="toolbar" style="margin-bottom:8px">
            <label><input type="checkbox" id="alertEnabled" /> \u542F\u7528\u544A\u8B66</label>
            <label>\u4F4E\u79EF\u5206\u9608\u503C: <input id="alertMinCredit" type="number" style="width:72px" value="50" /></label>
          </div>
          <div class="toolbar" style="margin-bottom:8px;font-size:11px">
            <label><input type="checkbox" class="alert-evt" value="ban" checked /> \u5C01\u53F7/\u7981\u7528</label>
            <label><input type="checkbox" class="alert-evt" value="401" checked /> 401\u5931\u6548</label>
            <label><input type="checkbox" class="alert-evt" value="cooling" checked /> \u5168\u6C60\u51B7\u5374</label>
            <label><input type="checkbox" class="alert-evt" value="low_credit" checked /> \u4F4E\u79EF\u5206\u9884\u8B66</label>
          </div>
          <textarea id="alertHooks" rows="3" placeholder="Webhook URL (\u652F\u6301 \u98DE\u4E66 / \u4F01\u5FAE / \u9489\u9489 / Telegram / Discord / \u901A\u7528 JSON)" style="width:100%"></textarea>
        </div>
      </div>

      <!-- \u591A\u7528\u6237\u4E0E\u79DF\u6237\u914D\u989D\u7BA1\u63A7 -->
      <div class="card">
        <div class="card-title">
          <span>\u{1F465} \u591A\u79DF\u6237\u7528\u6237\u3001\u4E13\u5C5E API Key \u4E0E\u914D\u989D\u7BA1\u63A7</span>
          <div style="display:flex;gap:8px;align-items:center">
            <label style="font-size:12px"><input type="checkbox" id="allowRegChk" onchange="toggleAllowRegister(this.checked)" /> \u5F00\u653E\u7528\u6237\u81EA\u52A9\u6CE8\u518C</label>
            <button class="btn btn-sm" onclick="loadAdminUsers()">\u21BB \u5237\u65B0\u7528\u6237\u5217\u8868</button>
          </div>
        </div>
        <div class="toolbar" style="margin-bottom:10px;flex-wrap:wrap;gap:6px">
          <input id="newUserName" placeholder="\u7528\u6237\u540D" style="width:110px" />
          <input id="newUserPass" type="password" placeholder="\u5BC6\u7801(\u22654\u4F4D)" style="width:105px" />
          <select id="newUserRole"><option value="user">\u666E\u901A\u7528\u6237</option><option value="admin">\u7BA1\u7406\u5458</option></select>
          <select id="newUserModelScope" title="\u6A21\u578B\u6743\u9650\u8303\u56F4"><option value="custom" selected>\u81EA\u5B9A\u4E49\u6A21\u578B</option><option value="free_only">\u4EC5\u514D\u8D39+\u8BBE\u5B9A</option><option value="all">\u4E0D\u9650\u6A21\u578B</option></select>
          <input id="newUserAllowedModels" placeholder="\u81EA\u5B9A\u4E49\u5141\u8BB8\u6A21\u578B(\u9017\u53F7\u5206\u9694)" style="width:175px" />
          <input id="newUserQuota" type="number" placeholder="\u65E5\u9650\u989D(0\u4E0D\u9650)" style="width:105px" />
          <input id="newUserRpm" type="number" placeholder="RPM(0\u4E0D\u9650)" style="width:95px" />
          <button class="btn btn-green btn-sm" onclick="createTenantUser()">+ \u65B0\u589E\u79DF\u6237</button>
          <button class="btn btn-amber btn-sm" onclick="quickShareFreeKey()">\u{1F381} \u5206\u4EAB\u81EA\u5B9A\u4E49 Key</button>
        </div>
        <div style="overflow-x:auto">
          <table>
            <thead><tr><th>\u7528\u6237\u540D</th><th>\u89D2\u8272</th><th>\u6A21\u578B\u6743\u9650</th><th>\u4E13\u5C5E API Key</th><th>\u4ECA\u65E5\u5DF2\u8017 / \u65E5\u4E0A\u9650</th><th>RPM</th><th>\u72B6\u6001</th><th>\u64CD\u4F5C</th></tr></thead>
            <tbody id="adminUsersTbody"></tbody>
          </table>
        </div>
      </div>

      <!-- DSH \u6302\u8F7D\u68C0\u6D4B -->
      <div class="card">
        <div class="card-title">
          <span>\u{1F50C} DeepSeek Harness (DSH) \u684C\u9762\u7AEF\u914D\u7F6E\u68C0\u6D4B\u4E0E\u4E00\u952E\u540C\u6B65</span>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm" onclick="checkDsh()">\u68C0\u6D4B\u72B6\u6001</button>
            <button class="btn btn-green btn-sm" onclick="syncDsh()">\u4E00\u952E\u540C\u6B65 baseURL</button>
          </div>
        </div>
        <div id="dshCheckBox" class="sub-row">\u70B9\u51FB\u300C\u68C0\u6D4B\u72B6\u6001\u300D\u68C0\u67E5\u672C\u673A cordis.patch.yml \u4E0E\u63D2\u4EF6\u6302\u8F7D</div>
      </div>

      <div class="card">
        <div class="card-title"><span>\u{1F50C} \u5176\u4ED6 IDE / CLI \u4E00\u952E\u63A5\u5165\u6307\u5357 (Claude Code \xB7 Codex \xB7 Cursor \xB7 Cline)</span></div>
        <div id="guideCardsGrid" class="grid-2" style="margin-bottom:0"></div>
      </div>
    </div>

    <!-- \u5E95\u90E8\u4E13\u5C5E\u54C1\u724C\u72B6\u6001\u4E0E\u5FEB\u901F\u94FE\u63A5 -->
    <footer style="margin-top:24px;padding:16px 4px 8px;border-top:1px solid #dbe5f1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:11px;color:var(--text-dim)">
      <div style="display:flex;align-items:center;gap:6px">
        <span style="font-weight:700;color:var(--blue)">\u26A1 WorkBuddy 2API</span>
        <span>\xB7 \u4F01\u4E1A\u7EA7\u9AD8\u5E76\u53D1\u591A\u8D26\u53F7\u8F6E\u8BE2\u4E0E\u6A21\u578B\u805A\u5408\u7F51\u5173</span>
      </div>
      <div style="display:flex;gap:14px;align-items:center">
        <a href="/healthz" target="_blank" style="color:var(--blue);text-decoration:none">\u5065\u5EB7\u63A2\u9488 (/healthz)</a>
        <a href="/portal" target="_blank" style="color:var(--blue);text-decoration:none">\u516C\u5F00\u95E8\u6237 (/portal)</a>
        <a href="https://github.com/XCool-603/dsh-workbuddy2api" target="_blank" style="color:var(--text-dim);text-decoration:none">GitHub \u4ED3\u5E93 \u2197</a>
      </div>
    </footer>
  </div>

  <!-- MODALS -->
  <div id="packsModal" class="modal-backdrop hidden">
    <div class="modal" style="width:680px">
      <div class="card-title"><span id="packsModalTitle">\u660E\u7EC6\u603B\u89C8</span><button class="btn btn-sm btn-pink" onclick="closeModal('packsModal')">\u5173\u95ED</button></div>
      <div id="packsModalToolbar" class="toolbar hidden">
        <button class="btn btn-sm" onclick="setOverviewRealm('all')">\u5168\u90E8</button>
        <button class="btn btn-sm btn-green" onclick="setOverviewRealm('cn')">\u56FD\u5185\u7248 CN</button>
        <button class="btn btn-sm" onclick="setOverviewRealm('global')">\u56FD\u9645\u7248 Global</button>
      </div>
      <div style="max-height:440px;overflow:auto">
        <table>
          <thead id="packsModalThead"><tr><th>\u540D\u79F0</th><th>\u7C7B\u578B</th><th>\u5269\u4F59</th><th>\u603B\u91CF</th><th>\u5DF2\u7528</th><th>\u5230\u671F\u65F6\u95F4</th></tr></thead>
          <tbody id="packsModalTbody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <div id="accountDetailModal" class="modal-backdrop hidden">
    <div class="modal" style="width:640px">
      <div class="card-title"><span id="accDetailTitle">\u8D26\u53F7\u8BE6\u7EC6\u6863\u6848</span><button class="btn btn-sm btn-pink" onclick="closeModal('accountDetailModal')">\u5173\u95ED</button></div>
      <div id="accDetailBody" style="font-size:12px;line-height:1.8"></div>
    </div>
  </div>

  <div id="updateTokenModal" class="modal-backdrop hidden">
    <div class="modal">
      <div class="card-title"><span id="updTokenTitle">\u4E00\u952E\u66F4\u65B0\u51ED\u8BC1 Token / \u6551\u6D3B\u8D26\u53F7</span><button class="btn btn-sm btn-pink" onclick="closeModal('updateTokenModal')">\u5173\u95ED</button></div>
      <input type="hidden" id="updTokenUid" />
      <div class="form-field" style="margin-bottom:10px"><label>\u65B0 Access Token (\u53EF\u9009):</label><textarea id="updAccessInput" rows="3"></textarea></div>
      <div class="form-field" style="margin-bottom:12px"><label>\u65B0 Refresh Token (\u63A8\u8350):</label><textarea id="updRefreshInput" rows="3"></textarea></div>
      <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-green" onclick="submitUpdateToken()">\u9A8C\u8BC1\u5E76\u6551\u6D3B\u8D26\u53F7</button></div>
    </div>
  </div>

  <div id="addTokenModal" class="modal-backdrop hidden">
    <div class="modal">
      <div class="card-title"><span>+ \u7C98\u8D34 Token \u6DFB\u52A0\u5355\u4E2A\u8D26\u53F7</span><button class="btn btn-sm btn-pink" onclick="closeModal('addTokenModal')">\u5173\u95ED</button></div>
      <div class="form-grid" style="margin-bottom:10px">
        <div class="form-field">
          <label>\u8D26\u53F7\u533A\u670D:</label>
          <select id="addTokenRealm"><option value="global">\u56FD\u9645\u7248 (Global / workbuddy.ai)</option><option value="cn">\u56FD\u5185\u7248 (CN / codebuddy.cn)</option></select>
        </div>
        <div class="form-field">
          <label>\u5907\u6CE8\u6635\u79F0 (\u53EF\u9009):</label>
          <input id="addTokenNick" placeholder="\u5982\uFF1A\u4E3B\u529B\u6D4B\u8BD5\u53F7" />
        </div>
      </div>
      <div class="form-field" style="margin-bottom:12px">
        <label>\u7C98\u8D34 Refresh Token \u6216 Access Token:</label>
        <textarea id="addTokenValue" rows="4" placeholder="\u652F\u6301\u81EA\u52A8\u8BC6\u522B JWT UID\uFF0C\u4F18\u5148\u586B Refresh Token \u53EF\u957F\u671F\u81EA\u52A8\u4FDD\u6D3B"></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button class="btn btn-green" onclick="submitAddToken()">\u{1F680} \u9A8C\u8BC1\u8FDE\u901A\u5E76\u5165\u6C60</button>
      </div>
    </div>
  </div>

  <div id="importModal" class="modal-backdrop hidden">
    <div class="modal">
      <div class="card-title"><span>\u6279\u91CF\u5BFC\u5165\u8D26\u53F7 (ZIP / JSON / token----refreshToken)</span><button class="btn btn-sm btn-pink" onclick="closeModal('importModal')">\u5173\u95ED</button></div>
      <div class="form-field" style="margin-bottom:10px">
        <label>\u9ED8\u8BA4\u533A\u670D\uFF08\u65E0\u660E\u786E\u6807\u8BB0\u65F6\u751F\u6548\uFF09:</label>
        <select id="importRealm"><option value="global">\u56FD\u9645\u7248 (Global / workbuddy.ai)</option><option value="cn">\u56FD\u5185\u7248 (CN / codebuddy.cn)</option></select>
      </div>
      <div class="form-field" style="margin-bottom:10px"><label>\u4E0A\u4F20 .zip / .json / .txt \u6587\u4EF6:</label><input type="file" id="importFileInput" accept=".zip,.json,.txt,.info" /></div>
      <div class="form-field" style="margin-bottom:12px"><label>\u6216\u76F4\u63A5\u7C98\u8D34\u6587\u672C:</label><textarea id="importTextarea" rows="7" placeholder="accessToken----refreshToken \u6216 JSON"></textarea></div>
      <div style="display:flex;justify-content:flex-end;gap:8px"><button id="importSubmitBtn" class="btn btn-green" onclick="submitImport()">\u{1F680} \u9A8C\u8BC1\u8FDE\u901A\u5E76\u5BFC\u5165</button></div>
      <div id="importResultBox" class="hidden" style="margin-top:12px"></div>
    </div>
  </div>

  <div id="oauthModal" class="modal-backdrop hidden">
    <div class="modal">
      <div class="card-title"><span id="oauthTitle">OAuth \u6388\u6743\u767B\u5F55</span><button class="btn btn-sm btn-pink" onclick="closeOAuthModal()">\u53D6\u6D88</button></div>
      <p style="font-size:12px;color:var(--text-dim)">\u8BF7\u5728\u65B0\u6253\u5F00\u7684\u6D4F\u89C8\u5668\u7A97\u53E3\u5B8C\u6210\u767B\u5F55\u6388\u6743\uFF0C\u63A7\u5236\u53F0\u6B63\u5728\u81EA\u52A8\u8F6E\u8BE2\u56DE\u8C03...</p>
      <div style="margin:10px 0"><a id="oauthLink" href="#" target="_blank" style="color:var(--cyan);word-break:break-all;font-size:12px"></a></div>
      <div id="oauthStatusText" class="tag tag-warn">\u7B49\u5F85\u7528\u6237\u5B8C\u6210\u7F51\u9875\u6388\u6743...</div>
    </div>
  </div>

  <div id="userPermModal" class="modal-backdrop hidden">
    <div class="modal" style="width:620px;max-width:95vw;max-height:88vh;overflow-y:auto">
      <div class="card-title"><span id="userPermModalTitle">\u{1F381} \u5206\u4EAB Key\uFF08\u81EA\u5B9A\u4E49\u53EF\u9009\u5168\u90E8\u6A21\u578B\uFF09</span><button class="btn btn-sm" onclick="closeDshPermModal()">\u53D6\u6D88</button></div>
      <div id="dshPermShareFields" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
        <div class="form-field"><label>\u5206\u4EAB\u5BF9\u8C61 / \u7528\u6237\u540D:</label><input id="dshPermUsername" placeholder="share_alice" /></div>
        <div class="form-field"><label>\u521D\u59CB\u5BC6\u7801 (\u22654\u4F4D):</label><input id="dshPermPassword" placeholder="\u81EA\u52A8\u751F\u6210" /></div>
        <div class="form-field"><label>\u6BCF\u65E5\u79EF\u5206\u4E0A\u9650 (0=\u4E0D\u9650):</label><input id="dshPermQuota" type="number" value="0" /></div>
        <div class="form-field"><label>RPM \u9650\u989D (0=\u4E0D\u9650):</label><input id="dshPermRpm" type="number" value="20" /></div>
      </div>
      <div class="form-field" style="margin-bottom:10px">
        <label>\u6A21\u578B\u8BBF\u95EE\u6743\u9650:</label>
        <select id="dshPermScope" onchange="onDshPermScopeChange()" style="width:100%">
          <option value="custom" selected>\u81EA\u5B9A\u4E49\u6A21\u578B\uFF08\u4EC5\u5141\u8BB8\u4E0B\u65B9\u6240\u9009/\u586B\u5199\u7684\u6A21\u578B\uFF0C\u6240\u6709\u6A21\u578B\u5747\u53EF\u9009\uFF09</option>
          <option value="free_only">\u4EC5 0 \u79EF\u5206\u514D\u8D39\u6A21\u578B + \u4E0B\u65B9\u989D\u5916\u8BBE\u5B9A\u6A21\u578B</option>
          <option value="all">\u4E0D\u9650\u6A21\u578B (\u5168\u90E8\u53EF\u7528)</option>
        </select>
      </div>
      <div id="dshPermModelsSection" style="border:1px solid var(--border);border-radius:8px;padding:10px;margin-bottom:10px;background:rgba(15,23,42,0.04)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;flex-wrap:wrap">
          <span style="font-size:12px;font-weight:600">\u53EF\u9009\u6A21\u578B\u5217\u8868\uFF08\u5168\u90E8\u6A21\u578B\u5747\u53EF\u70B9\u9009\u6216\u8F93\u5165 * \u901A\u914D\u7B26\uFF09</span>
          <span id="dshPermCountLabel" style="font-size:11px;color:var(--text-dim)">\u5DF2\u9009 0 \u4E2A</span>
        </div>
        <textarea id="dshPermAllowedInput" oninput="renderDshPermChips()" rows="2" placeholder="\u70B9\u51FB\u4E0B\u65B9\u6A21\u578B\u6309\u94AE\u52FE\u9009\uFF0C\u6216\u624B\u52A8\u8F93\u5165\u9017\u53F7\u5206\u9694\uFF0C\u4F8B\u5982: auto-free, global:deepseek-v4.1-flash-sg, cn:glm-5.3" style="width:100%;margin-bottom:8px;font-family:monospace;font-size:12px"></textarea>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">
          <input id="dshPermSearch" oninput="renderDshPermChips()" placeholder="\u{1F50D} \u641C\u7D22\u8FC7\u6EE4\u6A21\u578B..." style="flex:1;min-width:140px;font-size:11px" />
          <button type="button" class="btn btn-sm" onclick="selectDshPermChips('all')">\u5168\u9009\u5F53\u524D</button>
          <button type="button" class="btn btn-sm btn-green" onclick="selectDshPermChips('free')">\u4EC5\u9009\u514D\u8D39(x0.00)</button>
          <button type="button" class="btn btn-sm" onclick="selectDshPermChips('global')">\u5168\u9009\u56FD\u9645\u7248</button>
          <button type="button" class="btn btn-sm btn-amber" onclick="selectDshPermChips('cn')">\u5168\u9009\u56FD\u5185\u7248</button>
          <button type="button" class="btn btn-sm" onclick="selectDshPermChips('clear')">\u6E05\u7A7A</button>
        </div>
        <div id="dshPermChips" style="display:flex;flex-wrap:wrap;gap:5px;max-height:210px;overflow-y:auto"></div>
      </div>
      <div id="dshPermResultBox" class="hidden" style="margin-bottom:10px;padding:10px;border:1px solid var(--border);border-radius:8px;background:rgba(16,185,129,0.08)">
        <pre id="dshPermShareSummary" style="margin:0 0 8px 0;font-size:12px;white-space:pre-wrap"></pre>
        <button type="button" class="btn btn-sm btn-green" onclick="copyDshShareBundle()">\u{1F4CB} \u4E00\u952E\u590D\u5236\u5B8C\u6574\u5206\u4EAB\u4FE1\u606F</button>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button type="button" class="btn btn-sm" onclick="closeDshPermModal()">\u5173\u95ED</button>
        <button type="button" id="dshPermSubmitBtn" class="btn btn-sm btn-green" onclick="submitDshPermModal()">\u4FDD\u5B58</button>
      </div>
    </div>
  </div>

  <div id="loginModal" class="modal-backdrop hidden">
    <div class="modal" style="width:420px">
      <div class="card-title"><span>\u{1F510} WorkBuddy 2API \u63A7\u5236\u53F0\u9274\u6743</span></div>
      <div style="display:flex;gap:6px;margin-bottom:12px">
        <button class="btn btn-sm" id="tabLoginBtn" onclick="switchAuthTab('login')">\u5BC6\u7801\u767B\u5F55</button>
        <button class="btn btn-sm hidden" id="tabRegBtn" onclick="switchAuthTab('register')">\u6CE8\u518C\u8D26\u53F7</button>
      </div>
      <div class="form-field" style="margin-bottom:10px"><label>\u7528\u6237\u540D:</label><input id="loginUser" value="admin" /></div>
      <div class="form-field" style="margin-bottom:12px"><label>\u5BC6\u7801:</label><input id="loginPass" type="password" onkeydown="if(event.key==='Enter')submitAuth()" /></div>
      <button class="btn btn-green" style="width:100%;justify-content:center" onclick="submitAuth()">\u767B\u5F55\u8FDB\u5165\u63A7\u5236\u53F0</button>
      <div id="loginErrBox" style="color:var(--magenta);font-size:12px;margin-top:8px"></div>
    </div>
  </div>

  <div id="toast" class="toast hidden"></div>

  <script>
    const API = (window.__WB2A_API_ORIGIN__ || '') + '/plugins/dsh-workbuddy2api';
    function getApiOrigin() { return window.__WB2A_API_ORIGIN__ || window.location.origin; }
    function openExternalUrl(url) {
      if (typeof window.__wb2aOpenExternal === 'function') window.__wb2aOpenExternal(url);
      else window.open(url, '_blank');
    }
    async function askConfirm(msg) {
      if (typeof window.__wb2aConfirm === 'function') return window.__wb2aConfirm(msg);
      return window.confirm(msg);
    }
    async function askPrompt(msg, defVal) {
      if (typeof window.__wb2aPrompt === 'function') return window.__wb2aPrompt(msg, defVal);
      return window.prompt(msg, defVal);
    }
    let state = { accounts: [], activeUid: null, summary: {}, models: [], aliases: {}, modelRoutes: {}, autoFreeEnabled: true, freeModels: [], config: {}, runtimeNetwork: {}, auth: {} };
    let oauthPollTimer = null;
    let pgAttachment = null; // { kind: 'image' | 'text', name, data }
    let overviewMode = 'packs';
    let overviewRealm = 'all';
    let authMode = 'login';

    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      setTimeout(() => el.classList.add('hidden'), 3500);
    }

    function escapeHtml(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

    async function api(path, opts = {}) {
      const res = await fetch(API + path, opts);
      const data = await res.json().catch(() => ({}));
      if (res.status === 401 && data.authRequired) {
        showLoginModal(true);
      }
      return data;
    }

    function showLoginModal(allowReg = false) {
      document.getElementById('tabRegBtn').classList.toggle('hidden', !state.auth?.allowRegister && !allowReg);
      document.getElementById('loginModal').classList.remove('hidden');
    }

    function switchAuthTab(mode) { authMode = mode; document.getElementById('loginErrBox').textContent = ''; }

    async function submitAuth() {
      const username = document.getElementById('loginUser').value.trim() || 'admin';
      const password = document.getElementById('loginPass').value;
      const endpoint = authMode === 'register' ? '/auth/register' : '/auth/login';
      const res = await fetch(API + endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        document.getElementById('loginErrBox').textContent = data.error || '\u8BA4\u8BC1\u5931\u8D25';
        return;
      }
      if (authMode === 'register') {
        authMode = 'login';
        toast('\u6CE8\u518C\u6210\u529F\uFF0C\u8BF7\u767B\u5F55');
        return;
      }
      closeModal('loginModal');
      loadStatus(true);
    }

    async function doLogout() {
      await fetch(API + '/auth/logout', { method: 'POST' });
      showLoginModal(true);
    }

    function switchTab(tab) {
      const tabs = ['pool', 'models', 'playground', 'usage', 'welfare', 'tasks', 'settings'];
      tabs.forEach((t, idx) => {
        document.getElementById('tab-' + t).classList.toggle('hidden', t !== tab);
        document.querySelectorAll('.nav-btn')[idx].classList.toggle('active', t === tab);
      });
      if (tab === 'welfare') loadWelfareAndInvite();
      if (tab === 'tasks') loadTasks();
      if (tab === 'models') loadModels();
      if (tab === 'playground') { loadModels(); loadLogs(); }
      if (tab === 'usage') loadUsage();
      if (tab === 'settings') { renderSettings(); loadAdminUsers(); checkDsh(); }
    }

    async function loadStatus(refresh = false) {
      try {
        const data = await api('/status' + (refresh ? '?refresh=1' : ''));
        if (!data.ok) return;
        state.accounts = data.accounts || [];
        state.activeUid = data.activeUid;
        state.summary = data.summary || {};
        state.aliases = data.aliases || {};
        state.modelRoutes = data.modelRoutes || {};
        state.autoFreeEnabled = data.autoFreeEnabled !== false;
        state.enabledModels = data.enabledModels || [];
        state.config = data.config || {};
        state.runtimeNetwork = data.runtimeNetwork || {};
        state.auth = data.auth || {};
        document.getElementById('gatewayBadge').textContent = 'ONLINE v' + (data.serviceVersion || '${te}') + ' :' + (data.gatewayPort || ${e});
        const ub = document.getElementById('userBadge');
        const lb = document.getElementById('logoutBtn');
        if (state.auth.hasPassword && state.auth.currentUser) {
          ub.textContent = state.auth.currentUser.username + ' (' + state.auth.currentUser.role + ')';
          ub.classList.remove('hidden');
          lb.classList.remove('hidden');
        } else {
          ub.classList.add('hidden');
          lb.classList.add('hidden');
        }
        renderSummary();
        renderAccounts();
        syncUidSelectors();
        renderSettings();
      } catch (e) {
        toast('\u52A0\u8F7D\u72B6\u6001\u5931\u8D25: ' + e.message);
      }
    }

    function renderSummary() {
      const s = state.summary || {};
      const all = s.all || {}; const cn = s.cn || {}; const gl = s.global || {};
      document.getElementById('realmSummaryCards').innerHTML = [
        { title: '\u5168\u6C60\u5408\u8BA1 (All)', kpi: all.remain, sub: '\u5065\u5EB7 ' + (all.healthyCount||0) + ' / \u542F\u7528 ' + (all.enabledCount||0) + ' / \u5171 ' + (all.count||0) + ' | \u57FA ' + (all.baseRemain||0) + ' \u8D60 ' + (all.bonusRemain||0), cls: '' },
        { title: '\u56FD\u5185\u7248 (CodeBuddy CN)', kpi: cn.remain, sub: '\u53EF\u7528 ' + (cn.enabledCount||0) + '/' + (cn.count||0) + ' | \u603B\u989D ' + (cn.total||0), cls: 'green' },
        { title: '\u56FD\u9645\u7248 (WorkBuddy AI)', kpi: gl.remain, sub: '\u53EF\u7528 ' + (gl.enabledCount||0) + '/' + (gl.count||0) + ' | 7\u65E5\u5230\u671F ' + (gl.expiringRemain||0), cls: 'pink' }
      ].map(c => '<div class="card" style="margin:0;cursor:pointer" onclick="openOverviewModal(\\'balance\\')"><div class="card-title"><span>' + c.title + '</span></div><div class="kpi ' + c.cls + '">' + Number(c.kpi||0).toLocaleString() + '</div><div class="sub-row">' + c.sub + '</div></div>').join('');
    }

    function renderAccounts() {
      const tbody = document.getElementById('accountsTbody');
      document.getElementById('poolCountInfo').textContent = '\u5171 ' + state.accounts.length + ' \u4E2A\u8D26\u53F7';
      tbody.innerHTML = state.accounts.map(acc => {
        const b = acc.balance || {};
        const d = acc.diagnostics || {};
        const isAct = acc.uid === state.activeUid;
        const realmTag = acc.realm === 'global' ? '<span class="tag tag-global">GLOBAL</span>' : '<span class="tag tag-cn">CN</span>';
        let healthTag = '<span class="tag tag-cn">\u5065\u5EB7</span>';
        if (acc.manualDisabled) healthTag = '<span class="tag tag-err">\u624B\u52A8\u505C\u7528</span>';
        else if (acc.disabled) healthTag = '<span class="tag tag-err">\u81EA\u52A8\u7981\u7528</span>';
        else if (d.coolingDown) healthTag = '<span class="tag tag-warn">\u51B7\u5374 ' + (d.cooldownRemainingSec||0) + 's</span>';
        else if (d.modelCooldowns && d.modelCooldowns.length > 0) healthTag = '<span class="tag tag-warn">' + d.modelCooldowns.length + '\u6A21\u578B\u9650\u6D41</span>';
        const chkTag = acc.checkinState ? (' <span class="tag ' + (acc.checkinState.ok ? 'tag-cn' : 'tag-warn') + '">' + (acc.checkinState.ok ? '\u4ECA\u65E5\u5DF2\u7B7E' : '\u5F85\u91CD\u8BD5') + '</span>') : '';
        const pkgText = '\u57FA:' + (b.baseRemain||0) + ' \u8D60:' + (b.bonusRemain||0) + ' \u8D2D:' + (b.purchasedRemain||0);
        return '<tr>' +
          '<td><strong>' + escapeHtml(acc.nickname || acc.uid) + '</strong>' + (isAct ? ' <span class="tag tag-cn">\u4F18\u5148</span>' : '') + '<br><span style="color:var(--text-dim);font-size:11px">' + escapeHtml(acc.uid) + '</span></td>' +
          '<td>' + realmTag + '</td>' +
          '<td style="font-weight:700;color:var(--cyan)">' + Number(b.remain || 0).toLocaleString() + '<br><span style="color:var(--text-dim);font-size:10px">/ ' + Number(b.total || 0).toLocaleString() + '</span></td>' +
          '<td style="font-size:11px;color:var(--text-dim)">' + pkgText + '<br>\u6D3B\u8DC3\u5305: ' + (b.activePackCount||0) + ' <button class="btn btn-sm" style="padding:1px 6px;margin-left:4px" onclick="openPacksModal(\\'' + acc.uid + '\\')">\u660E\u7EC6</button></td>' +
          '<td>' + healthTag + chkTag + '<br><span style="font-size:10px;color:var(--text-dim)">\u6210\u529F:' + (d.stats?.successCount||0) + ' \u5931\u8D25:' + (d.stats?.failCount||0) + '</span></td>' +
          '<td>' + (acc.inFlight || 0) + ' / ' + (d.limit || 3) + '</td>' +
          '<td style="display:flex;gap:4px;flex-wrap:wrap">' +
            (isAct ? '' : '<button class="btn btn-sm" onclick="switchAcc(\\'' + acc.uid + '\\')">\u4F18\u5148</button>') +
            '<button class="btn btn-sm" onclick="openAccountDetail(\\'' + acc.uid + '\\')">\u8BE6\u60C5</button>' +
            '<button class="btn btn-sm" onclick="openUpdateToken(\\'' + acc.uid + '\\')">\u6362Token</button>' +
            (acc.manualDisabled
              ? '<button class="btn btn-sm btn-green" onclick="adminAction(\\'' + acc.uid + '\\', \\'manualEnable\\')">\u6062\u590D</button>'
              : '<button class="btn btn-sm btn-pink" onclick="adminAction(\\'' + acc.uid + '\\', \\'disable\\')">\u505C\u7528</button>') +
            ((acc.disabled || d.coolingDown || (d.modelCooldowns && d.modelCooldowns.length))
              ? '<button class="btn btn-sm btn-amber" onclick="adminAction(\\'' + acc.uid + '\\', \\'revive\\')">\u590D\u6D3B/\u89E3\u7194\u65AD</button>' : '') +
            '<button class="btn btn-sm btn-pink" onclick="deleteAcc(\\'' + acc.uid + '\\')">\u5220</button>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    function syncUidSelectors() {
      const opts = state.accounts.map(a => '<option value="' + a.uid + '" ' + (a.uid === state.activeUid ? 'selected' : '') + '>[' + a.realm.toUpperCase() + '] ' + escapeHtml(a.nickname) + '</option>').join('');
      const wSel = document.getElementById('welfareUidSelect');
      const tSel = document.getElementById('tasksUidSelect');
      const prevW = wSel.value; const prevT = tSel.value;
      wSel.innerHTML = opts; tSel.innerHTML = opts;
      if (prevW) wSel.value = prevW; if (prevT) tSel.value = prevT;
    }

    async function switchAcc(uid) { await api('/accounts/switch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) }); toast('\u5DF2\u5207\u6362\u4F18\u5148\u8D26\u53F7'); loadStatus(); }
    async function deleteAcc(uid) { if (!(await askConfirm('\u786E\u8BA4\u5220\u9664 ' + uid + ' \u5417\uFF1F'))) return; await api('/accounts/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) }); toast('\u5DF2\u5220\u9664'); loadStatus(); }
    async function adminAction(uid, action) {
      toast('\u6267\u884C ' + action + ' ...');
      const res = await api('/accounts/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, action }) });
      toast(res.message || (res.ok ? '\u6210\u529F' : res.error));
      loadStatus(action === 'refresh' || action === 'trial');
    }
    async function refreshAllTokens() { toast('\u6B63\u5728\u6279\u91CF\u5237\u65B0...'); const res = await api('/accounts/refresh-all', { method: 'POST' }); toast('\u5237\u65B0: \u6210\u529F ' + res.refreshed + ', \u5931\u8D25 ' + res.failed); loadStatus(true); }
    async function clearAllCooldowns() { const res = await api('/accounts/clear-all-cooldowns', { method: 'POST' }); toast('\u5DF2\u6E05\u7406 ' + (res.cleared || 0) + ' \u6761\u51B7\u5374'); loadStatus(); }
    async function batchCheckin() { toast('\u6B63\u5728\u6279\u91CF\u7B7E\u5230...'); const res = await api('/checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ all: true }) }); toast(res.message || '\u5B8C\u6210'); loadStatus(true); }
    async function batchTrial() { toast('\u6B63\u5728\u4E3A\u56FD\u9645\u7248\u8D26\u53F7\u6279\u91CF\u9886 Trial...'); const res = await api('/trial/batch', { method: 'POST' }); toast('\u6267\u884C\u5B8C\u6210: ' + (res.results?.length || 0) + ' \u4E2A'); loadStatus(true); }

    function openUpdateToken(uid) {
      const acc = state.accounts.find(a => a.uid === uid);
      document.getElementById('updTokenUid').value = uid;
      document.getElementById('updTokenTitle').textContent = '\u66F4\u65B0\u51ED\u8BC1 \u2014 ' + (acc?.nickname || uid);
      document.getElementById('updAccessInput').value = '';
      document.getElementById('updRefreshInput').value = '';
      document.getElementById('updateTokenModal').classList.remove('hidden');
    }
    async function submitUpdateToken() {
      const uid = document.getElementById('updTokenUid').value;
      const accessToken = document.getElementById('updAccessInput').value.trim();
      const refreshToken = document.getElementById('updRefreshInput').value.trim();
      const res = await api('/accounts/update_token', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ uid, accessToken, refreshToken })
      });
      toast(res.message || res.error || '\u5B8C\u6210');
      if (res.ok) { closeModal('updateTokenModal'); loadStatus(true); }
    }

    async function openAccountDetail(uid) {
      const acc = state.accounts.find(a => a.uid === uid);
      if (!acc) return;
      document.getElementById('accDetailTitle').textContent = (acc.nickname || uid) + ' (' + acc.realm.toUpperCase() + ') \u8BE6\u60C5';
      const d = acc.diagnostics || {};
      const b = acc.balance || {};
      const invRes = await api('/invite/info?uid=' + encodeURIComponent(uid)).catch(() => ({}));
      const inv = invRes.info || {};
      document.getElementById('accDetailBody').innerHTML =
        '<div><strong>UID:</strong> ' + escapeHtml(acc.uid) + ' | <strong>\u72B6\u6001:</strong> ' + (acc.disabledReason || acc.manualDisabledReason || '\u6B63\u5E38') + '</div>' +
        '<div><strong>\u5269\u4F59\u79EF\u5206:</strong> ' + (b.remain || 0) + ' / ' + (b.total || 0) + ' (7\u65E5\u8FC7\u671F: ' + (b.expiringRemain || 0) + ')</div>' +
        '<div><strong>\u4E13\u5C5E\u9080\u8BF7\u7801:</strong> ' + escapeHtml(inv.inviteCode || '-') + ' | <strong>\u53D7\u9080\u4EBA\u6570:</strong> ' + (inv.invitedCount || 0) + '</div>' +
        '<div style="margin-top:8px"><strong>\u6A21\u578B\u7EA7\u9650\u6D41\u51B7\u5374:</strong> ' + ((d.modelCooldowns || []).map(c => c.model + '(' + c.remainingSec + 's)').join(', ') || '\u65E0') + '</div>' +
        '<div class="toolbar" style="margin-top:12px">' +
          '<button class="btn btn-sm" onclick="adminAction(\\'' + uid + '\\', \\'refresh\\')">\u5237\u65B0\u4F59\u989D\u4E0EToken</button>' +
          (acc.realm === 'global' ? '<button class="btn btn-sm btn-green" onclick="adminAction(\\'' + uid + '\\', \\'trial\\')">\u9886\u53D6 Trial</button>' : '') +
          '<button class="btn btn-sm btn-amber" onclick="adminAction(\\'' + uid + '\\', \\'revive\\')">\u89E3\u9664\u51B7\u5374\u590D\u6D3B</button>' +
        '</div>';
      document.getElementById('accountDetailModal').classList.remove('hidden');
    }

    function openOverviewModal(mode) {
      overviewMode = mode;
      document.getElementById('packsModalToolbar').classList.remove('hidden');
      renderOverviewBody();
      document.getElementById('packsModal').classList.remove('hidden');
    }
    function setOverviewRealm(r) { overviewRealm = r; renderOverviewBody(); }
    function renderOverviewBody() {
      const accs = state.accounts.filter(a => overviewRealm === 'all' || a.realm === overviewRealm);
      if (overviewMode === 'balance') {
        document.getElementById('packsModalTitle').textContent = '\u5168\u6C60\u8D26\u53F7\u4F59\u989D\u603B\u89C8 (' + accs.length + '\u4E2A)';
        document.getElementById('packsModalThead').innerHTML = '<tr><th>\u8D26\u53F7</th><th>\u533A\u670D</th><th>\u5269\u4F59\u79EF\u5206</th><th>\u57FA\u7840/\u8D60\u9001/\u8D2D\u4E70</th><th>7\u65E5\u8FC7\u671F</th><th>\u72B6\u6001</th></tr>';
        document.getElementById('packsModalTbody').innerHTML = accs.map(a => {
          const b = a.balance || {};
          return '<tr><td><strong>' + escapeHtml(a.nickname) + '</strong></td><td>' + a.realm + '</td><td style="color:var(--cyan);font-weight:700">' + (b.remain || 0) + '</td><td>' + (b.baseRemain||0) + '/' + (b.bonusRemain||0) + '/' + (b.purchasedRemain||0) + '</td><td>' + (b.expiringRemain||0) + '</td><td>' + (a.disabled || a.manualDisabled ? '\u505C\u7528' : '\u6D3B\u8DC3') + '</td></tr>';
        }).join('');
      } else {
        document.getElementById('packsModalTitle').textContent = '\u5168\u6C60\u79EF\u5206\u5305\u660E\u7EC6\u6C47\u603B';
        document.getElementById('packsModalThead').innerHTML = '<tr><th>\u6240\u5C5E\u8D26\u53F7</th><th>\u5305\u540D\u79F0</th><th>\u5269\u4F59</th><th>\u603B\u91CF</th><th>\u5DF2\u7528</th><th>\u5230\u671F\u65F6\u95F4</th></tr>';
        const rows = [];
        for (const a of accs) {
          for (const p of (a.balance?.packages || [])) {
            rows.push('<tr><td>' + escapeHtml(a.nickname) + ' (' + a.realm + ')</td><td>' + escapeHtml(p.name) + '</td><td style="color:var(--cyan);font-weight:700">' + (p.remain ?? 0) + '</td><td>' + (p.size ?? p.total ?? 0) + '</td><td>' + (p.used ?? 0) + '</td><td>' + escapeHtml(p.expireTime || '\u6C38\u4E45') + '</td></tr>');
          }
        }
        document.getElementById('packsModalTbody').innerHTML = rows.join('') || '<tr><td colspan="6">\u6682\u65E0\u6D3B\u8DC3\u79EF\u5206\u5305</td></tr>';
      }
    }

    function openPacksModal(uid) {
      const acc = state.accounts.find(a => a.uid === uid);
      if (!acc) return;
      document.getElementById('packsModalToolbar').classList.add('hidden');
      const packs = acc.balance?.packages || [];
      document.getElementById('packsModalTitle').textContent = (acc.nickname || uid) + ' \u2014 \u79EF\u5206\u5305\u660E\u7EC6 (' + packs.length + '\u4E2A)';
      document.getElementById('packsModalThead').innerHTML = '<tr><th>\u79EF\u5206\u5305\u540D\u79F0</th><th>\u7C7B\u578B</th><th>\u5269\u4F59</th><th>\u603B\u91CF</th><th>\u5DF2\u7528</th><th>\u5230\u671F\u65F6\u95F4</th></tr>';
      document.getElementById('packsModalTbody').innerHTML = packs.map(p =>
        '<tr><td>' + escapeHtml(p.name) + '</td><td>' + escapeHtml(p.type || '-') + '</td><td style="font-weight:700;color:var(--cyan)">' + (p.remain ?? 0) + '</td><td>' + (p.size ?? p.total ?? 0) + '</td><td>' + (p.used ?? 0) + '</td><td>' + escapeHtml(p.expireTime || '\u6C38\u4E45') + '</td></tr>'
      ).join('') || '<tr><td colspan="6" style="color:var(--text-dim)">\u6682\u65E0\u6FC0\u6D3B\u79EF\u5206\u5305\u8BB0\u5F55</td></tr>';
      document.getElementById('packsModal').classList.remove('hidden');
    }

    async function startOAuth(realm) {
      const res = await api('/oauth/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ realm }) });
      if (!res.ok) return toast('\u53D1\u8D77\u5931\u8D25: ' + res.error);
      document.getElementById('oauthTitle').textContent = (realm === 'global' ? '\u56FD\u9645\u7248 WorkBuddy AI' : '\u56FD\u5185\u7248 CodeBuddy') + ' OAuth \u767B\u5F55';
      document.getElementById('oauthLink').href = res.url; document.getElementById('oauthLink').textContent = res.url;
      document.getElementById('oauthModal').classList.remove('hidden');
      openExternalUrl(res.url);
      if (oauthPollTimer) clearInterval(oauthPollTimer);
      oauthPollTimer = setInterval(async () => {
        const poll = await api('/oauth/poll', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ realm, state: res.state }) });
        if (poll.success) {
          clearInterval(oauthPollTimer); oauthPollTimer = null;
          closeModal('oauthModal'); toast('\u767B\u5F55\u6210\u529F: ' + (poll.account?.nickname || poll.account?.account?.nickname || '\u65B0\u8D26\u53F7')); loadStatus(true);
        }
      }, 2000);
    }
    function closeOAuthModal() { if (oauthPollTimer) clearInterval(oauthPollTimer); oauthPollTimer = null; closeModal('oauthModal'); }
    function openImportModal() { document.getElementById('importResultBox').classList.add('hidden'); document.getElementById('importModal').classList.remove('hidden'); }
    function openAddTokenModal() {
      document.getElementById('addTokenValue').value = '';
      document.getElementById('addTokenNick').value = '';
      document.getElementById('addTokenModal').classList.remove('hidden');
    }
    async function submitAddToken() {
      const token = document.getElementById('addTokenValue').value.trim();
      const nickname = document.getElementById('addTokenNick').value.trim();
      const realm = document.getElementById('addTokenRealm').value || 'global';
      if (!token) return toast('\u8BF7\u5148\u7C98\u8D34 Access \u6216 Refresh Token');
      toast('\u6B63\u5728\u9A8C\u8BC1\u8D26\u53F7\u8FDE\u901A\u6027\u5E76\u5165\u6C60...');
      const res = await api('/accounts/add', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, realm, nickname }) });
      if (!res.ok) return toast('\u274C \u6DFB\u52A0\u5931\u8D25: ' + (res.error || '\u672A\u77E5\u9519\u8BEF'));
      closeModal('addTokenModal');
      toast('\u2705 \u5DF2\u6DFB\u52A0\u8D26\u53F7: ' + (res.account?.account?.nickname || '\u65B0\u8D26\u53F7'));
      loadStatus(true);
    }
    async function submitImport() {
      const realm = document.getElementById('importRealm').value;
      const fileEl = document.getElementById('importFileInput');
      const textEl = document.getElementById('importTextarea');
      const btn = document.getElementById('importSubmitBtn');
      const box = document.getElementById('importResultBox');
      const hasFile = Boolean(fileEl.files && fileEl.files[0]);
      const rawText = (textEl.value || '').trim();
      if (!hasFile && !rawText) {
        box.innerHTML = '<div style="padding:10px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;font-size:12px;color:#b91c1c">\u8BF7\u5148\u9009\u62E9 .zip / .json / .txt \u6587\u4EF6\uFF0C\u6216\u7C98\u8D34\u8D26\u53F7\u51ED\u8BC1\u6587\u672C</div>';
        box.classList.remove('hidden');
        return;
      }

      const oldBtnText = btn ? btn.textContent : '\u{1F680} \u9A8C\u8BC1\u8FDE\u901A\u5E76\u5BFC\u5165';
      if (btn) {
        btn.disabled = true;
        btn.textContent = '\u23F3 \u6B63\u5728\u89E3\u6790\u5E76\u6821\u9A8C\u8FDE\u901A...';
      }
      box.innerHTML = '<div style="padding:10px;border-radius:8px;background:#f8fafc;border:1px solid #dbe5f1;font-size:12px;color:#475569">\u23F3 \u6B63\u5728\u4E0A\u4F20\u5E76\u9010\u4E2A\u9A8C\u8BC1\u8D26\u53F7\u6709\u6548\u6027\uFF0C\u8BF7\u7A0D\u5019...</div>';
      box.classList.remove('hidden');

      try {
        let payload = { defaultRealm: realm, content: rawText };
        if (hasFile) {
          const bytes = new Uint8Array(await fileEl.files[0].arrayBuffer());
          let bin = '';
          const chunk = 0x8000;
          for (let i = 0; i < bytes.length; i += chunk) {
            bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
          }
          payload = { defaultRealm: realm, base64Zip: btoa(bin) };
        }
        const res = await api('/accounts/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const items = res.details || res.results || res.items || [];
        const rowsHtml = items.slice(0, 30).map(it =>
          '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #e2e8f0;font-size:11px">' +
            '<span><strong>' + escapeHtml(it.nickname || it.uid || '\u672A\u547D\u540D') + '</strong> \xB7 ' + escapeHtml(it.realm || realm) + '</span>' +
            '<span class="tag ' + (it.ok !== false ? 'tag-cn' : 'tag-err') + '">' + escapeHtml(it.status || (it.ok !== false ? '\u6210\u529F' : (it.error || '\u5931\u8D25'))) + '</span>' +
          '</div>'
        ).join('');
        box.innerHTML =
          '<div style="padding:10px;border-radius:8px;background:#f8fafc;border:1px solid #dbe5f1">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:' + (rowsHtml ? '8px' : '0') + '">' +
              '<span class="tag tag-cn">\u2705 \u65B0\u589E ' + (res.imported || 0) + ' \u4E2A</span>' +
              '<span class="tag tag-global">\u{1F504} \u66F4\u65B0 ' + (res.updated || 0) + ' \u4E2A</span>' +
              '<span class="tag ' + ((res.failed || 0) > 0 ? 'tag-err' : 'tag-cn') + '">\u274C \u5931\u8D25 ' + (res.failed || 0) + ' \u4E2A</span>' +
              (res.error ? '<span style="font-size:11px;color:var(--magenta)">' + escapeHtml(res.error) + '</span>' : (!res.total ? '<span style="font-size:11px;color:var(--amber)">\u672A\u8BC6\u522B\u5230\u6709\u6548\u8D26\u53F7\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6216\u7C98\u8D34\u683C\u5F0F</span>' : '')) +
            '</div>' +
            rowsHtml +
          '</div>';
        box.classList.remove('hidden');
        toast('\u5BFC\u5165\u5B8C\u6210: \u65B0\u589E ' + (res.imported || 0) + ' / \u66F4\u65B0 ' + (res.updated || 0) + ' / \u5931\u8D25 ' + (res.failed || 0));
        loadStatus(true);
      } catch (err) {
        box.innerHTML = '<div style="padding:10px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;font-size:12px;color:#b91c1c">\u274C \u5BFC\u5165\u8BF7\u6C42\u5931\u8D25: ' + escapeHtml(err?.message || String(err)) + '</div>';
        box.classList.remove('hidden');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = oldBtnText;
        }
      }
    }
    function exportZip() {
      if (typeof window.__wb2aExportZip === 'function') window.__wb2aExportZip();
      else window.location.href = API + '/accounts/export.zip';
    }

    function setWelfareResult(summary, badgeText, badgeCls, rowsHtml) {
      const b = document.getElementById('welfareSummaryBadge');
      if (b) { b.textContent = badgeText || '\u5B8C\u6210'; b.className = 'tag ' + (badgeCls || 'tag-cn'); }
      const box = document.getElementById('welfareResultBox');
      if (box) {
        box.innerHTML = '<div style="font-weight:600;color:#0f172a;margin-bottom:8px">' + escapeHtml(summary) + '</div>' + (rowsHtml || '');
      }
    }

    function renderBatchAccountTable(items, mode) {
      if (!Array.isArray(items) || items.length === 0) return '<div class="sub-row">\u672C\u6B21\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u56FD\u5185\u7248\u6216\u53EF\u7528\u8D26\u53F7\u3002</div>';
      return '<div style="overflow-x:auto"><table><thead><tr><th>\u8D26\u53F7</th><th>\u72B6\u6001</th><th>\u7ED3\u679C\u8BE6\u60C5</th><th>\u6536\u76CA</th></tr></thead><tbody>' +
        items.map(it => {
          let detail = it.message || it.summary || it.status || '-';
          let gain = '-';
          let ok = it.ok !== false && it.status !== 'error' && it.status !== 'adopt_failed';
          if (mode === 'travel') {
            const acts = it.results?.actions || [];
            detail = acts.length ? acts.map(a => a.message || a.action).join('\uFF1B') : (it.detail || it.reason || it.status || '\u5DF2\u5B8C\u6210');
            const c = acts.reduce((acc, a) => acc + Number(a.rewardCredit || 0), 0);
            if (c > 0) gain = '+' + c + ' \u79EF\u5206';
          } else if (mode === 'welfare') {
            const c = Number(it.totalCreditsGained || 0);
            if (c > 0) gain = '+' + c + ' \u79EF\u5206';
            const steps = Array.isArray(it.log) ? it.log.filter(l => l.ok && l.message).slice(0, 3).map(l => l.message).join(' \xB7 ') : '';
            if (steps) detail = steps;
          } else if (mode === 'school') {
            const c = Number(it.creditGained || 0);
            if (c > 0) gain = '+' + c + ' \u79EF\u5206';
            detail = it.summary || it.message || it.error || '\u5DF2\u5B8C\u6210';
          }
          return '<tr><td><strong>' + escapeHtml(it.nickname || it.uid || '-') + '</strong></td>' +
            '<td><span class="tag ' + (ok ? 'tag-cn' : 'tag-warn') + '">' + (ok ? '\u6210\u529F' : '\u8DF3\u8FC7/\u5F02\u5E38') + '</span></td>' +
            '<td>' + escapeHtml(detail) + '</td>' +
            '<td style="font-weight:700;color:var(--emerald)">' + escapeHtml(gain) + '</td></tr>';
        }).join('') +
      '</tbody></table></div>';
    }

    async function loadWelfareAndInvite() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid; if (!uid) return;
      const [tr, gr, inv] = await Promise.all([
        api('/travel/status?uid=' + encodeURIComponent(uid)),
        api('/growth/status?uid=' + encodeURIComponent(uid)),
        api('/invite/info?uid=' + encodeURIComponent(uid))
      ]);
      const trBox = document.getElementById('travelVisualBox');
      const btnAdopt = document.getElementById('btnAdoptCat');
      const btnClaim = document.getElementById('btnClaimCat');
      if (!tr.ok || tr.travel?.isGlobal) {
        btnAdopt.classList.add('hidden'); btnClaim.classList.add('hidden');
        trBox.innerHTML = '<span class="tag tag-global">\u56FD\u9645\u7248\u65E0\u732B\u732B\u4F53\u7CFB</span> <span style="color:var(--text-dim)">' + escapeHtml(tr.travel?.message || tr.message || '\u8BF7\u5207\u6362 CN \u56FD\u5185\u7248\u8D26\u53F7') + '</span>';
      } else {
        const buddy = tr.buddy;
        const ts = tr.travel || {};
        btnAdopt.classList.toggle('hidden', Boolean(buddy));
        btnClaim.classList.toggle('hidden', ts.state !== 'arrived');
        const stMap = { idle: '\u7A7A\u95F2\u5F85\u6D3E\u51FA', traveling: '\u65C5\u884C\u63A2\u7D22\u4E2D', arrived: '\u{1F389} \u5DF2\u5230\u7AD9\u53EF\u9886\u5956', unsupported: '\u4E0D\u652F\u6301', error: '\u67E5\u8BE2\u5F02\u5E38' };
        const stCls = ts.state === 'arrived' ? 'tag-cn' : ts.state === 'traveling' ? 'tag-global' : 'tag-warn';
        trBox.innerHTML =
          '<div><strong>\u5BA0\u7269\u6863\u6848:</strong> ' + (buddy ? ('<span class="tag tag-cn">' + escapeHtml(buddy.name) + '</span>') : '<span class="tag tag-warn">\u5C1A\u672A\u9886\u517B\uFF08\u70B9\u53F3\u4E0A\u89D2\u9886\u517B\u9001 300 \u5206\uFF09</span>') + '</div>' +
          '<div style="margin-top:4px"><strong>\u65C5\u884C\u72B6\u6001:</strong> <span class="tag ' + stCls + '">' + escapeHtml(stMap[ts.state] || ts.state || '\u672A\u77E5') + '</span>' +
          ' \xB7 \u5F85\u9886\u5956\u52B1: <strong style="color:var(--emerald)">+' + (ts.rewardCredit || 0) + ' \u79EF\u5206</strong>' +
          (ts.dailyLimitReached ? ' \xB7 <span class="tag tag-err">\u4ECA\u65E5\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650</span>' : '') + '</div>';
      }

      document.getElementById('inviteBox').innerHTML = inv.ok
        ? '<div><strong>\u4E13\u5C5E\u9080\u8BF7\u7801:</strong> <span style="color:var(--cyan);font-weight:700;font-size:14px">' + escapeHtml(inv.info.inviteCode || '\u6682\u672A\u5206\u914D') + '</span></div>' +
          '<div><strong>\u9080\u8BF7\u6218\u7EE9:</strong> \u5DF2\u9080 <strong>' + (inv.info.invitedCount || 0) + '</strong> \u4EBA (\u6709\u6548 ' + (inv.info.validInviteCount || 0) + ') \xB7 \u7D2F\u8BA1\u83B7\u5956 <strong style="color:var(--emerald)">+' + (inv.info.rewardCredit || 0) + '</strong> / ' + (inv.info.capValue || 30000) + ' \u79EF\u5206</div>' +
          '<div><strong>\u9080\u8BF7\u94FE\u63A5:</strong> ' + (inv.info.inviteUrl ? '<a style="color:var(--cyan)" target="_blank" href="' + escapeHtml(inv.info.inviteUrl) + '">' + escapeHtml(inv.info.inviteUrl) + '</a>' : '-') + '</div>'
        : '<span style="color:var(--text-dim)">\u65E0\u6CD5\u83B7\u53D6\u9080\u8BF7\u4FE1\u606F</span>';

      const sk = gr.streak || {};
      const cards = sk.makeupCards?.balance || 0;
      const chances = typeof gr.chances === 'number' ? gr.chances : (gr.chancesRemaining || 0);
      const tiers = gr.tiers || [];
      const tierHtml = tiers.map(t => {
        const av = t.status === 'available';
        const cl = t.status === 'claimed';
        return '<div style="border:1px solid #dbe5f1;border-radius:8px;padding:8px 12px;background:#f8fafc;display:flex;align-items:center;gap:10px">' +
          '<div><strong>' + escapeHtml(t.label) + '</strong><br><span style="font-size:11px;color:var(--text-dim)">' + (cl ? '\u2705 \u5DF2\u5151\u6362' : av ? '\u{1F31F} \u53EF\u9886\u53D6' : '\u23F3 \u672A\u89E3\u9501') + '</span></div>' +
          (av ? '<button class="btn btn-sm btn-green" onclick="redeemTier(\\'' + t.tier + '\\')">\u7ACB\u5373\u5151\u6362</button>' : '') +
        '</div>';
      }).join('');
      document.getElementById('streakVisualBox').innerHTML =
        '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px">' +
          '<span><strong>\u5F53\u524D\u8FDE\u767B:</strong> <span class="tag tag-cn">' + (sk.days || 0) + ' \u5929</span></span>' +
          '<span><strong>\u8865\u7B7E\u5361\u4F59\u989D:</strong> <span class="tag tag-global">' + cards + ' / ' + (sk.makeupCards?.max || 3) + ' \u5F20</span></span>' +
          '<span><strong>\u5269\u4F59\u62BD\u5956\u6B21\u6570:</strong> <span class="tag ' + (chances > 0 ? 'tag-warn' : 'tag-global') + '">' + chances + ' \u6B21</span></span>' +
        '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' + tierHtml + '</div>';
    }

    async function adoptCat() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      toast('\u6B63\u5728\u9886\u517B\u7B2C\u4E00\u53EA AI \u5C0F\u732B...');
      const res = await api('/travel/adopt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      setWelfareResult(res.message || (res.ok ? '\u9886\u517B\u6210\u529F +300 \u79EF\u5206' : '\u9886\u517B\u672A\u5B8C\u6210'), res.ok ? '\u9886\u517B\u6210\u529F' : '\u63D0\u793A', res.ok ? 'tag-cn' : 'tag-warn', '');
      loadWelfareAndInvite(); loadStatus(true);
    }
    async function claimCatReward() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const tr = await api('/travel/status?uid=' + encodeURIComponent(uid));
      const recordId = tr.travel?.recordId || 0;
      const res = await api('/travel/claim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, recordId }) });
      setWelfareResult(res.message || '\u65C5\u884C\u5956\u52B1\u68C0\u67E5\u5B8C\u6210', res.ok ? '\u9886\u5956\u6210\u529F' : '\u63D0\u793A', res.ok ? 'tag-cn' : 'tag-warn', '');
      loadWelfareAndInvite(); loadStatus(true);
    }
    async function runSingleTravel() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      toast('\u6B63\u5728\u81EA\u52A8\u5DE1\u68C0\u5F53\u524D\u8D26\u53F7\u732B\u732B...');
      const res = await api('/travel/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      setWelfareResult(res.summary || '\u5DE1\u68C0\u5B8C\u6210', res.ok ? '\u5B8C\u6210' : '\u8DF3\u8FC7', res.ok ? 'tag-cn' : 'tag-warn', '');
      loadWelfareAndInvite(); loadStatus(true);
    }
    async function departTravel() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const locationId = Number(document.getElementById('travelLocSelect').value || 4);
      const res = await api('/travel/depart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, locationId }) });
      setWelfareResult(res.message || '\u6D3E\u51FA\u6307\u4EE4\u5DF2\u63D0\u4EA4', res.ok ? '\u5DF2\u6D3E\u51FA' : '\u63D0\u793A', res.ok ? 'tag-cn' : 'tag-warn', '');
      loadWelfareAndInvite();
    }
    async function batchRunTravel() {
      toast('\u6B63\u5728\u5168\u53F7\u5DE1\u68C0\u732B\u732B\u65C5\u884C...');
      const res = await api('/travel/run-all', { method: 'POST' });
      setWelfareResult(res.message || '\u5168\u6C60\u732B\u732B\u5DE1\u68C0\u5B8C\u6210', '\u5168\u6C60\u5DE1\u68C0', 'tag-cn', renderBatchAccountTable(res.results, 'travel'));
      toast('\u5DE1\u68C0\u5B8C\u6210'); loadStatus(true);
    }
    async function batchClaimAll() {
      toast('\u6B63\u5728\u4E3A\u6240\u6709\u8D26\u53F7\u81EA\u52A8\u9886\u6EE1\u5168\u5957\u798F\u5229...');
      const res = await api('/growth/claim-all', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ all: true }) });
      setWelfareResult(res.message || '\u5168\u53F7\u798F\u5229\u9886\u53D6\u5B8C\u6210', '\u5168\u53F7\u5B8C\u6210', 'tag-cn', renderBatchAccountTable(res.results, 'welfare'));
      toast('\u5168\u53F7\u798F\u5229\u5B8C\u6210'); loadStatus(true);
    }
    async function singleCheckin() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const res = await api('/checkin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      setWelfareResult(res.message || '\u7B7E\u5230\u5B8C\u6210', res.ok ? '\u7B7E\u5230\u6210\u529F' : '\u5DF2\u7B7E/\u8DF3\u8FC7', res.ok ? 'tag-cn' : 'tag-warn', '');
      toast(res.message || '\u5B8C\u6210'); loadStatus(true);
    }
    async function claimGiftAndComp() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const res = await api('/growth/gift', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      const rows = (res.items || []).map(it =>
        '<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0"><span><strong>' + escapeHtml(it.name) + '</strong>: ' + escapeHtml(it.message || '-') + '</span><span class="tag ' + (it.ok ? 'tag-cn' : 'tag-warn') + '">' + (it.credit ? '+' + it.credit + '\u5206' : (it.ok ? '\u6210\u529F' : '\u5DF2\u9886/\u65E0')) + '</span></div>'
      ).join('');
      setWelfareResult(res.message || '\u793C\u5305\u68C0\u67E5\u5B8C\u6210', '\u793C\u5305/\u6D3B\u8DC3', 'tag-cn', rows);
      loadStatus(true);
    }
    async function redeemTier(tier) {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const res = await api('/growth/redeem', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, tier }) });
      setWelfareResult(res.message || '\u5151\u6362\u5B8C\u6210', res.ok ? '\u5DF2\u5151\u6362' : '\u63D0\u793A', res.ok ? 'tag-cn' : 'tag-warn', '');
      loadWelfareAndInvite(); loadStatus(true);
    }
    async function runMakeupCard() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const res = await api('/growth/makeup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      setWelfareResult(res.message || '\u8865\u7B7E\u68C0\u67E5\u5B8C\u6210', res.ok ? '\u5DF2\u8865\u7B7E' : '\u65E0\u9700\u8865\u7B7E', res.ok ? 'tag-cn' : 'tag-global', '');
      loadWelfareAndInvite();
    }
    async function drawLottery() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const res = await api('/growth/lottery/draw', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      const r = res.result || {};
      setWelfareResult(r.message || (r.ok ? '\u62BD\u5956\u6210\u529F' : '\u6682\u65E0\u53EF\u7528\u62BD\u5956\u6B21\u6570'), r.ok ? '\u{1F389} \u4E2D\u5956' : '\u63D0\u793A', r.ok ? 'tag-cn' : 'tag-warn', '');
      loadWelfareAndInvite(); loadStatus(true);
    }
    async function bindInvite() {
      const uid = document.getElementById('welfareUidSelect').value || state.activeUid;
      const inviteCode = document.getElementById('bindInviteInput').value.trim();
      const res = await api('/invite/bind', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, inviteCode }) });
      toast(res.message || '\u5B8C\u6210');
      setWelfareResult(res.message || '\u9080\u8BF7\u7ED1\u5B9A\u5904\u7406\u5B8C\u6BD5', res.ok ? '\u7ED1\u5B9A\u6210\u529F' : '\u7ED1\u5B9A\u5931\u8D25', res.ok ? 'tag-cn' : 'tag-err', '');
    }

    async function loadSchoolStatus(uid) {
      const badge = document.getElementById('schoolStatusBadge');
      const box = document.getElementById('schoolVisualBox');
      if (!badge || !box) return;
      const res = await api('/school/status?uid=' + encodeURIComponent(uid));
      const st = res.status || {};
      if (st.skipped) {
        badge.textContent = '\u4EC5\u56FD\u5185\u7248\u652F\u6301'; badge.className = 'tag tag-global';
        box.textContent = '\u5F53\u524D\u9009\u4E2D\u8D26\u53F7\u4E3A\u56FD\u9645\u7248 (Global)\uFF0C\u5F00\u5B66\u5B63\u6D3B\u52A8\u4E0E\u62BD\u5956\u4EC5\u652F\u6301\u4E2D\u56FD\u533A\u8D26\u53F7\u3002';
        return;
      }
      if (!st.ok) {
        badge.textContent = '\u62C9\u53D6\u5931\u8D25'; badge.className = 'tag tag-err';
        box.textContent = st.error || '\u67E5\u8BE2\u5F00\u5B66\u5B63\u6D3B\u52A8\u5931\u8D25';
        return;
      }
      if (!st.inPeriod) {
        badge.textContent = '\u5F53\u524D\u672A\u5728\u6D3B\u52A8\u671F'; badge.className = 'tag tag-warn';
        box.textContent = '\u5F53\u524D\u8D26\u53F7\u5F00\u5B66\u5B63\u6D3B\u52A8\u7A97\u53E3\u6682\u672A\u5F00\u542F (in_period=false)\u3002';
        return;
      }
      badge.textContent = '\u6D3B\u52A8\u8FDB\u884C\u4E2D \xB7 \u62BD\u5956\u4F59\u989D ' + (st.chance?.balance || 0) + ' \u6B21';
      badge.className = 'tag tag-cn';
      const ts = st.tasks || [];
      box.innerHTML = ts.map(t => {
        const done = t.status === 'claimed' || t.status === 'completed';
        return '<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #edf2f7">' +
          '<span><strong>' + escapeHtml(t.title || t.task_code) + '</strong> <span style="color:var(--text-dim)">(' + (t.progress || 0) + '/' + (t.target_count || 1) + ')</span></span>' +
          '<span class="tag ' + (done ? 'tag-cn' : 'tag-warn') + '">' + escapeHtml(t.status || 'pending') + '</span></div>';
      }).join('') || '\u6D3B\u52A8\u8FDB\u884C\u4E2D\uFF0C\u53EF\u76F4\u63A5\u70B9\u51FB\u4E0A\u65B9\u300C\u5F00\u5B66\u5B63\u4EFB\u52A1+\u8F6C\u76D8\u300D\u6267\u884C\u6253\u5361\u4E0E\u62BD\u5956\u3002';
    }

    async function loadTasks() {
      const uid = document.getElementById('tasksUidSelect').value || state.activeUid; if (!uid) return;
      loadSchoolStatus(uid);
      const res = await api('/tasks/list?uid=' + encodeURIComponent(uid));
      const listEl = document.getElementById('tasksList');
      if (!res.ok) { listEl.innerHTML = '<div style="color:var(--magenta)">' + escapeHtml(res.message || '\u52A0\u8F7D\u5931\u8D25') + '</div>'; return; }
      const items = res.tasks || [];
      const claimedCnt = items.filter(t => t.accept_status === 'claimed').length;
      document.getElementById('tasksSummary').textContent = '\u5171 ' + items.length + ' \u9879 (\u5DF2\u9886\u5956 ' + claimedCnt + ' \u9879)';
      listEl.innerHTML = items.map(t => {
        const st = t.accept_status || 'pending';
        const cur = t.progress?.current ?? 0;
        const tgt = t.progress?.target ?? 1;
        const rew = t.reward_credit ? ('+' + t.reward_credit + ' \u5206') : '';
        const stLabel = st === 'claimed' ? '\u2705 \u5DF2\u9886\u5956' : st === 'completed' ? '\u{1F31F} \u53EF\u9886\u53D6' : st === 'accepted' ? '\u23F3 \u8FDB\u884C\u4E2D' : '\u26AA \u5F85\u89E6\u53D1';
        const stCls = st === 'claimed' ? 'tag-cn' : st === 'completed' ? 'tag-warn' : st === 'accepted' ? 'tag-global' : 'tag-err';
        return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:12px">' +
          '<div><strong>' + escapeHtml(t.title || t.task_code || '\u672A\u547D\u540D\u4EFB\u52A1') + '</strong> <span style="color:var(--text-dim)">(' + escapeHtml(t.task_code || '-') + ')</span>' +
          (rew ? ' <span class="tag tag-global">' + rew + '</span>' : '') + '</div>' +
          '<div style="display:flex;gap:8px;align-items:center"><span style="color:var(--text-dim);font-size:11px">\u8FDB\u5EA6 ' + cur + '/' + tgt + '</span><span class="tag ' + stCls + '">' + stLabel + '</span></div></div>';
      }).join('') || '<div class="sub-row">\u5F53\u524D\u8D26\u53F7\u6682\u65E0\u53EF\u67E5\u8BE2\u6210\u957F\u4EFB\u52A1\uFF08\u6210\u957F\u4EFB\u52A1\u4EC5\u9762\u5411\u56FD\u5185\u7248\u8D26\u53F7\uFF09</div>';
    }

    async function runTasks(all) {
      const uid = document.getElementById('tasksUidSelect').value || state.activeUid;
      toast('\u6B63\u5728\u81EA\u52A8\u70B9\u4EAE\u4E0E\u6536\u5272\u6210\u957F\u4EFB\u52A1...');
      const res = await api('/tasks/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, all }) });
      if (all) toast('\u5168\u6C60\u6210\u957F\u4EFB\u52A1\u5DF2\u5B8C\u6210 (' + (res.results?.length || 0) + ' \u4E2A\u56FD\u5185\u53F7)');
      else toast(res.result?.summary || '\u6210\u957F\u4EFB\u52A1\u6267\u884C\u5B8C\u6210');
      loadTasks(); loadStatus(true);
    }

    async function runSchoolActivity(all) {
      const uid = document.getElementById('tasksUidSelect').value || state.activeUid;
      toast(all ? '\u6B63\u5728\u5168\u6C60\u5DE1\u68C0\u5F00\u5B66\u5B63\u6D3B\u52A8\u4E0E\u8F6C\u76D8\u62BD\u5956...' : '\u6B63\u5728\u6267\u884C\u5355\u53F7\u5F00\u5B66\u5B63\u6D3B\u52A8\u4E0E\u8F6C\u76D8\u62BD\u5956...');
      const res = await api('/school/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid, all }) });
      const badge = document.getElementById('schoolStatusBadge');
      const box = document.getElementById('schoolVisualBox');
      if (all) {
        badge.textContent = '\u5168\u6C60\u5DF2\u5B8C\u6210'; badge.className = 'tag tag-cn';
        box.innerHTML = renderBatchAccountTable(res.results, 'school');
      } else {
        const r = res.result || {};
        badge.textContent = r.inPeriod === false ? '\u672A\u5728\u6D3B\u52A8\u671F' : ('+' + (r.creditGained || 0) + ' \u79EF\u5206');
        badge.className = 'tag ' + (r.ok ? 'tag-cn' : 'tag-err');
        const prizeTags = (r.prizes || []).map(p => '<span class="tag tag-cn">\u{1F381} ' + escapeHtml(p.label || p.prizeCode) + (p.credit ? ' (+' + p.credit + ')' : '') + '</span>').join(' ');
        box.innerHTML = '<div style="font-weight:600;color:#0f172a;margin-bottom:6px">' + escapeHtml(r.summary || r.message || r.error || '\u6267\u884C\u5B8C\u6BD5') + '</div>' + (prizeTags ? '<div>\u672C\u8F6E\u8F6C\u76D8\u5956\u54C1: ' + prizeTags + '</div>' : '');
      }
      toast('\u5F00\u5B66\u5B63\u6D3B\u52A8\u4E0E\u62BD\u5956\u5B8C\u6210');
      loadStatus(true);
    }

    async function runNightCat() {
      toast('\u6B63\u5728\u68C0\u67E5\u5E76\u8FD0\u884C\u6DF1\u591C\u732B\u732B\u4EFB\u52A1...');
      const res = await api('/tasks/nightcat', { method: 'POST' });
      toast(res.message || '\u5B8C\u6210');
      if (res.ok) loadTasks();
    }

    function rateBadgeHtml(m) {
      const rate = m?.rate || '-';
      const mul = typeof m?.multiplier === 'number' ? m.multiplier : null;
      let cls = 'tag-global';
      if (m?.isFree || mul === 0) cls = 'tag-cn';
      else if (mul !== null && mul > 3.0) cls = 'tag-err';
      else if (mul !== null && mul > 1.0) cls = 'tag-warn';
      const label = (m?.isFree || mul === 0) ? ('\u514D\u8D39 ' + rate) : rate;
      const extraBadge = m?.badge ? ' <span class="tag tag-err">' + escapeHtml(m.badge) + '</span>' : '';
      return '<span class="tag ' + cls + '">' + escapeHtml(label) + '</span>' + extraBadge;
    }

    function renderVisualRoutesAndAliases() {
      const rList = document.getElementById('routesVisualList');
      const aList = document.getElementById('aliasesVisualList');
      if (rList) {
        const rEntries = Object.entries(state.modelRoutes || {});
        rList.innerHTML = rEntries.map(([g, ts]) =>
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;background:#f8fafc;border:1px solid #dbe5f1;border-radius:8px;font-size:11px">' +
            '<span><strong style="color:var(--cyan)">' + escapeHtml(g) + '</strong> \u2794 ' + escapeHtml(Array.isArray(ts) ? ts.join(' \u2192 ') : String(ts)) + '</span>' +
            '<button class="btn btn-sm btn-pink" onclick="removeVisualRoute(\\'' + escapeHtml(g) + '\\')">\u5220</button>' +
          '</div>'
        ).join('') || '<div class="sub-row">\u6682\u672A\u914D\u7F6E\u81EA\u5B9A\u4E49\u8DEF\u7531\u7EC4</div>';
      }
      if (aList) {
        const aEntries = Object.entries(state.aliases || {});
        aList.innerHTML = aEntries.map(([from, to]) =>
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;background:#f8fafc;border:1px solid #dbe5f1;border-radius:8px;font-size:11px">' +
            '<span><strong>' + escapeHtml(from) + '</strong> \u2794 <span style="color:var(--emerald)">' + escapeHtml(to) + '</span></span>' +
            '<button class="btn btn-sm btn-pink" onclick="removeVisualAlias(\\'' + escapeHtml(from) + '\\')">\u5220</button>' +
          '</div>'
        ).join('') || '<div class="sub-row">\u6682\u672A\u914D\u7F6E\u6A21\u578B\u522B\u540D</div>';
      }
      const rtArea = document.getElementById('modelRoutesTextarea');
      const alArea = document.getElementById('aliasesTextarea');
      if (rtArea) rtArea.value = JSON.stringify(state.modelRoutes || {}, null, 2);
      if (alArea) alArea.value = JSON.stringify(state.aliases || {}, null, 2);
    }
    function syncVisualFromJson() {
      try {
        state.modelRoutes = JSON.parse(document.getElementById('modelRoutesTextarea').value || '{}');
        state.aliases = JSON.parse(document.getElementById('aliasesTextarea').value || '{}');
        renderVisualRoutesAndAliases();
      } catch (_) {}
    }
    function addVisualRoute() {
      const name = document.getElementById('newRouteName').value.trim();
      const ts = document.getElementById('newRouteTargets').value.split(',').map(s => s.trim()).filter(Boolean);
      if (!name || ts.length === 0) return toast('\u8BF7\u586B\u5199\u7EC4\u540D\u548C\u81F3\u5C11\u4E00\u4E2A\u76EE\u6807\u6A21\u578B');
      state.modelRoutes = { ...(state.modelRoutes || {}), [name]: ts };
      document.getElementById('newRouteName').value = '';
      document.getElementById('newRouteTargets').value = '';
      renderVisualRoutesAndAliases();
    }
    function removeVisualRoute(name) {
      const next = { ...(state.modelRoutes || {}) }; delete next[name]; state.modelRoutes = next;
      renderVisualRoutesAndAliases();
    }
    function addVisualAlias() {
      const from = document.getElementById('newAliasFrom').value.trim();
      const to = document.getElementById('newAliasTo').value.trim();
      if (!from || !to) return toast('\u8BF7\u586B\u5199\u8BF7\u6C42\u6A21\u578B\u540D\u548C\u6620\u5C04\u76EE\u6807');
      state.aliases = { ...(state.aliases || {}), [from]: to };
      document.getElementById('newAliasFrom').value = '';
      document.getElementById('newAliasTo').value = '';
      renderVisualRoutesAndAliases();
    }
    function removeVisualAlias(from) {
      const next = { ...(state.aliases || {}) }; delete next[from]; state.aliases = next;
      renderVisualRoutesAndAliases();
    }
    function addClaudePresetAliases() {
      state.aliases = {
        ...(state.aliases || {}),
        'claude-sonnet-4-6': 'global:gpt-6.1-sol',
        'claude-opus-4-6': 'global:gpt-6-astra',
        'claude-haiku-4-5': 'cn:deepseek-v4.1-flash'
      };
      renderVisualRoutesAndAliases();
      toast('\u5DF2\u6DFB\u52A0 Claude Code \u5E38\u7528\u522B\u540D\u6620\u5C04\uFF08\u70B9\u51FB\u4FDD\u5B58\u6309\u94AE\u751F\u6548\uFF09');
    }

    async function loadModels() {
      const res = await api('/models'); if (!res.ok) return;
      state.models = res.models || []; state.enabledModels = res.enabledModels || [];
      state.aliases = res.aliases || {}; state.freeModels = res.freeModels || [];
      state.modelRoutes = res.modelRoutes || {}; state.autoFreeEnabled = res.autoFreeEnabled !== false;
      document.getElementById('autoFreeToggle').checked = state.autoFreeEnabled;
      document.getElementById('freeModelsInput').value = state.freeModels.join(', ');
      renderVisualRoutesAndAliases();
      renderModelsTable();
      const pgSel = document.getElementById('pgModelSelect');
      if (pgSel) {
        const cur = pgSel.value;
        pgSel.innerHTML = state.models.map(m => '<option value="' + escapeHtml(m.id) + '">' + escapeHtml(m.id) + ' [' + escapeHtml(m.rate || '-') + ']</option>').join('');
        if (cur) pgSel.value = cur;
      }
    }

    function testModelInPlayground(modelId) { switchTab('playground'); const sel = document.getElementById('pgModelSelect'); if (sel) sel.value = modelId; }
    async function quickPingModel(modelId) {
      toast('\u6B63\u5728\u6D4B\u901F ' + modelId + ' ...');
      const t0 = Date.now();
      const res = await fetch(API + '/playground/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: modelId, stream: false, max_tokens: 32, messages: [{ role: 'user', content: 'Say OK' }] })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) toast('\u2705 ' + modelId + ' \u8FDE\u901A (' + (Date.now() - t0) + 'ms)');
      else toast('\u274C ' + modelId + ' \u5931\u8D25: ' + (json.error?.message || res.status));
    }

    function renderModelsTable() {
      const q = (document.getElementById('modelSearch').value || '').toLowerCase();
      const modeSel = document.getElementById('modelFilterMode');
      if (!window._dshModelFilterInit) {
        const accs = state.accounts || [];
        const activeAccs = accs.filter(a => !a.disabled && !a.manualDisabled);
        const totalRemain = activeAccs.reduce((s, a) => s + Number(a.balance?.remain ?? a.remainCredits ?? 0), 0);
        const isFreeUser = state.currentUser && state.currentUser.modelScope === 'free_only';
        if (isFreeUser || (activeAccs.length > 0 && totalRemain <= 0)) {
          modeSel.value = 'free';
          window._dshModelFilterInit = true;
        }
      }
      const mode = modeSel.value || 'free';
      const enabledSet = new Set(state.enabledModels);
      const hasAccountsLoaded = Array.isArray(state.accounts) && state.accounts.length > 0;
      const activeRealms = new Set((state.accounts || []).filter(a => !a.disabled && !a.manualDisabled).map(a => a.realm || 'cn'));
      const filtered = state.models.filter(m => {
        if (q && !(m.id.toLowerCase().includes(q) || (m.name||'').toLowerCase().includes(q))) return false;
        const realmAvailable = !hasAccountsLoaded || !m.realm || activeRealms.has(m.realm);
        const notBlocked = m.available !== false && !m.blocked;
        if (mode === 'usable' && (!realmAvailable || !notBlocked)) return false;
        if (mode === 'free' && ((!m.isFree && m.multiplier !== 0) || !realmAvailable || !notBlocked)) return false;
        if (mode === 'low' && (m.multiplier === null || m.multiplier === undefined || m.multiplier > 0.2)) return false;
        if (mode === 'cn' && m.realm !== 'cn') return false;
        if (mode === 'global' && m.realm !== 'global') return false;
        if (mode === 'reasoning' && !m.supportsReasoning && !(m.supportedEfforts && m.supportedEfforts.length)) return false;
        return true;
      });
      const hidden = state.models.length - filtered.length;
      document.getElementById('modelCountLabel').textContent = '\u663E\u793A ' + filtered.length + ' / \u5171 ' + state.models.length + ' \u4E2A\u6A21\u578B' + (hidden > 0 ? '\uFF08\u5DF2\u5C4F\u853D ' + hidden + ' \u4E2A\uFF09' : '');
      document.getElementById('modelsTbody').innerHTML = filtered.map(m => {
        const caps = [];
        if (m.supportsImages) caps.push('\u89C6\u89C9');
        if (m.supportsReasoning || (m.supportedEfforts && m.supportedEfforts.length)) caps.push('\u601D\u8003');
        if (m.supportsToolCall) caps.push('\u5DE5\u5177');
        return '<tr><td><input type="checkbox" class="model-chk" value="' + escapeHtml(m.id) + '" ' + (enabledSet.has(m.id) ? 'checked' : '') + ' /></td>' +
          '<td><strong>' + escapeHtml(m.id) + '</strong><br><span style="color:var(--text-dim);font-size:11px">' + escapeHtml(m.description || m.name || '') + '</span></td>' +
          '<td>' + rateBadgeHtml(m) + '</td><td style="font-size:11px">' + (caps.join(' \xB7 ') || '\u6587\u672C') + '</td>' +
          '<td><span class="tag ' + (m.realm === 'cn' ? 'tag-cn' : 'tag-global') + '">' + escapeHtml(m.realm) + '</span></td>' +
          '<td>' + Math.round((m.contextWindow || 0) / 1000) + 'k / ' + Math.round((m.maxTokens || 0) / 1000) + 'k</td>' +
          '<td style="display:flex;gap:4px"><button class="btn btn-sm" onclick="quickPingModel(\\'' + escapeHtml(m.id) + '\\')">\u26A1\u6D4B</button><button class="btn btn-sm" onclick="testModelInPlayground(\\'' + escapeHtml(m.id) + '\\')">\u8BD5\u8DD1</button></td></tr>';
      }).join('');
    }

    async function discoverModels() { toast('\u6B63\u5728\u53D1\u73B0\u4E0A\u6E38\u6700\u65B0\u6A21\u578B...'); const res = await api('/models/discover', { method: 'POST' }); toast('\u5B8C\u6210\uFF0C\u5171 ' + (res.models?.length || 0) + ' \u4E2A'); loadModels(); }
    async function saveModelsConfig() {
      const enabledModels = Array.from(document.querySelectorAll('.model-chk:checked')).map(el => el.value);
      const freeModels = document.getElementById('freeModelsInput').value.split(',').map(s => s.trim()).filter(Boolean);
      const autoFreeEnabled = document.getElementById('autoFreeToggle').checked;
      let aliases = state.aliases || {};
      let modelRoutes = state.modelRoutes || {};
      const alArea = document.getElementById('aliasesTextarea');
      const rtArea = document.getElementById('modelRoutesTextarea');
      try {
        if (alArea && alArea.value.trim()) aliases = JSON.parse(alArea.value);
        if (rtArea && rtArea.value.trim()) modelRoutes = JSON.parse(rtArea.value);
      } catch (e) {
        return toast('\u9AD8\u7EA7 JSON \u683C\u5F0F\u9519\u8BEF: ' + e.message);
      }
      await api('/models', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ enabledModels, aliases, modelRoutes, freeModels, autoFreeEnabled }) });
      toast('\u6A21\u578B\u8DEF\u7531\u3001\u8FC7\u6EE4\u4E0E\u522B\u540D\u5DF2\u4FDD\u5B58'); loadModels();
    }

    async function loadLogs() {
      const res = await api('/logs'); if (!res.ok) return;
      const inFlight = res.inFlight || [];
      document.getElementById('inFlightBox').innerHTML = inFlight.length > 0 ? inFlight.map(r => '<span class="tag tag-warn">[' + escapeHtml(r.model) + ' ' + escapeHtml(r.rate) + '] ' + escapeHtml(r.nickname) + ' (' + Math.round(r.elapsedMs / 1000) + 's)</span>').join(' ') : '\u5F53\u524D\u65E0\u5728\u9014\u8BF7\u6C42\uFF08\u5E76\u53D1\u7A7A\u95F2\uFF09';
      const logs = res.logs || [];
      document.getElementById('logsTbody').innerHTML = logs.map(l =>
        '<tr><td>' + escapeHtml(l.time) + '</td><td><strong>' + escapeHtml(l.model) + '</strong><br><span style="font-size:10px;color:var(--text-dim)">' + escapeHtml(l.protocol + '/' + l.mode) + '</span></td><td><span class="tag tag-global">' + escapeHtml(l.rate || '-') + '</span></td><td>' + escapeHtml(l.account || l.uid) + '</td><td><span class="tag ' + (l.status >= 400 ? 'tag-err' : 'tag-cn') + '">' + l.status + '</span></td><td>' + (l.ttfbMs ? l.ttfbMs + 'ms / ' : '') + l.totalTokens + ' tok' + (l.tokensPerSec ? ' / ' + l.tokensPerSec + ' t/s' : '') + '</td><td>' + (l.credit !== null && l.credit !== undefined ? ('-' + l.credit) : '-') + '</td></tr>'
      ).join('') || '<tr><td colspan="7" style="color:var(--text-dim)">\u6682\u65E0\u8BF7\u6C42\u6D41\u6C34\u8BB0\u5F55</td></tr>';
    }

    function handlePgFile(ev) {
      const file = ev.target.files?.[0]; if (!file) return;
      const badge = document.getElementById('pgAttachBadge');
      const clr = document.getElementById('pgAttachClear');
      const reader = new FileReader();
      if (file.type.startsWith('image/')) {
        reader.onload = () => { pgAttachment = { kind: 'image', name: file.name, data: reader.result }; badge.textContent = '\u{1F4F7} ' + file.name; badge.classList.remove('hidden'); clr.classList.remove('hidden'); };
        reader.readAsDataURL(file);
      } else {
        reader.onload = () => { pgAttachment = { kind: 'text', name: file.name, data: String(reader.result || '').slice(0, 32000) }; badge.textContent = '\u{1F4C4} ' + file.name; badge.classList.remove('hidden'); clr.classList.remove('hidden'); };
        reader.readAsText(file);
      }
    }
    function clearPgAttachment() { pgAttachment = null; document.getElementById('pgFileInput').value = ''; document.getElementById('pgAttachBadge').classList.add('hidden'); document.getElementById('pgAttachClear').classList.add('hidden'); }

    async function runPlayground() {
      const model = document.getElementById('pgModelSelect').value || 'auto-free';
      const effort = document.getElementById('pgEffortSelect').value;
      const prompt = document.getElementById('pgPromptInput').value.trim() || '\u4F60\u597D\uFF0C\u8BF7\u7528\u4E00\u53E5\u8BDD\u4ECB\u7ECD\u4F60\u81EA\u5DF1';
      const stream = document.getElementById('pgStreamChk').checked;
      const outEl = document.getElementById('pgOutputBox'); const badge = document.getElementById('pgStatsBadge');
      outEl.textContent = '\u23F3 \u6B63\u5728\u8BF7\u6C42 ' + model + ' ...'; badge.textContent = '\u8BF7\u6C42\u4E2D...';

      let contentPayload = prompt;
      if (pgAttachment?.kind === 'image') {
        contentPayload = [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: pgAttachment.data } }];
      } else if (pgAttachment?.kind === 'text') {
        contentPayload = prompt + '\\n\\n[\u9644\u4EF6: ' + pgAttachment.name + ']\\n' + pgAttachment.data;
      }

      const body = { model, stream, messages: [{ role: 'user', content: contentPayload }] };
      if (effort) body.reasoning_effort = effort;
      const t0 = Date.now(); let firstTokenMs = 0;

      const res = await fetch(API + '/playground/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!res.ok) { outEl.textContent = '\u274C HTTP ' + res.status + ': ' + await res.text(); badge.textContent = '\u5931\u8D25 ' + res.status; loadLogs(); return; }
      if (stream) {
        outEl.textContent = ''; const reader = res.body.getReader(); const dec = new TextDecoder();
        let buf = '', acc = '', reasoning = '', usage = null;
        while (true) {
          const { done, value } = await reader.read(); if (done) break;
          buf += dec.decode(value, { stream: true }).replace(/\\r\\n/g, '\\n');
          let idx;
          while ((idx = buf.indexOf('\\n\\n')) !== -1) {
            const frame = buf.slice(0, idx); buf = buf.slice(idx + 2);
            for (const line of frame.split('\\n')) {
              if (!line.startsWith('data:')) continue;
              const d = line.slice(5).trim(); if (!d || d === '[DONE]') continue;
              try {
                const p = JSON.parse(d); if (p.usage) usage = p.usage;
                const delta = p.choices?.[0]?.delta || {};
                if (delta.reasoning_content) { if (!firstTokenMs) firstTokenMs = Date.now() - t0; reasoning += delta.reasoning_content; }
                if (delta.content) { if (!firstTokenMs) firstTokenMs = Date.now() - t0; acc += delta.content; }
                outEl.textContent = (reasoning ? '[\u601D\u8003\u8FC7\u7A0B]\\n' + reasoning + '\\n\\n[\u56DE\u7B54\u6B63\u6587]\\n' : '') + acc;
              } catch (_) {}
            }
          }
        }
        badge.textContent = 'TTFB ' + (firstTokenMs || (Date.now()-t0)) + 'ms | \u603B\u8017\u65F6 ' + (Date.now()-t0) + 'ms | Tok ' + (usage?.total_tokens || '-');
      } else {
        const json = await res.json(); const msg = json.choices?.[0]?.message || {};
        outEl.textContent = (msg.reasoning_content ? '[\u601D\u8003\u8FC7\u7A0B]\\n' + msg.reasoning_content + '\\n\\n[\u56DE\u7B54\u6B63\u6587]\\n' : '') + (msg.content || JSON.stringify(json, null, 2));
        badge.textContent = '\u8017\u65F6 ' + (Date.now()-t0) + 'ms | Tok ' + (json.usage?.total_tokens || '-');
      }
      loadLogs();
    }

    async function loadUsage(dateStr = '') {
      const selEl = document.getElementById('usageDateSelect');
      const targetDate = dateStr || selEl?.value || '';
      const res = await api('/usage' + (targetDate ? '?date=' + encodeURIComponent(targetDate) : ''));
      if (!res.ok) return;
      const st = res.stats;
      if (selEl && Array.isArray(st.availableDates)) {
        selEl.innerHTML = st.availableDates.map(d => '<option value="' + d + '" ' + (d === st.activeDate ? 'selected' : '') + '>' + d + '</option>').join('');
      }
      document.getElementById('usageSummaryCards').innerHTML = [
        { title: (st.activeDate || '\u4ECA\u65E5') + ' \u8BF7\u6C42 / \u603B\u8BF7\u6C42', kpi: st.today.requests + ' / ' + st.summary.totalRequests, sub: '\u5F53\u65E5\u6263\u8D39 ' + (st.today.credit || 0) + ' \u79EF\u5206', cls: '' },
        { title: '\u5F53\u65E5\u8F93\u5165 / \u8F93\u51FA Tokens', kpi: (st.today.totalTokens || 0).toLocaleString(), sub: '\u5165 ' + st.today.inputTokens.toLocaleString() + ' / \u51FA ' + st.today.outputTokens.toLocaleString(), cls: 'green' },
        { title: '\u5386\u53F2\u7D2F\u8BA1\u6D88\u8017\u79EF\u5206', kpi: Number(st.summary.totalCredit || 0).toFixed(2), sub: '\u603B\u6210\u529F ' + (st.summary.totalSuccess || 0) + ' / \u5931\u8D25 ' + (st.summary.totalFailed || 0), cls: 'pink' }
      ].map(c => '<div class="card" style="margin:0"><div class="card-title"><span>' + c.title + '</span></div><div class="kpi ' + c.cls + '">' + c.kpi + '</div><div class="sub-row">' + c.sub + '</div></div>').join('');
      const max7 = Math.max(1, ...st.trend7d.map(d => d.tokens));
      document.getElementById('chart7d').innerHTML = st.trend7d.map(d => '<div class="bar-col" title="' + d.date + ': ' + d.tokens + ' tok"><div class="bar-fill" style="height:' + Math.max(4, Math.round(d.tokens / max7 * 90)) + '%"></div><div class="bar-lbl">' + d.date + '</div></div>').join('');
      const max24 = Math.max(1, ...st.hourly.map(h => h.tokens));
      document.getElementById('chart24h').innerHTML = st.hourly.map(h => '<div class="bar-col" title="' + h.hour + ': ' + h.tokens + ' tok"><div class="bar-fill" style="height:' + Math.max(3, Math.round(h.tokens / max24 * 90)) + '%"></div><div class="bar-lbl">' + h.hour.replace('\u65F6','') + '</div></div>').join('');
      document.getElementById('usageModelsTbody').innerHTML = (st.modelBreakdown || []).map(r =>
        '<tr><td><strong>' + escapeHtml(r.model) + '</strong></td><td>' + rateBadgeHtml(r) + '</td><td>' + r.requests + ' (' + r.success + '/' + r.failed + ')</td><td>' + r.inputTokens.toLocaleString() + ' / ' + r.outputTokens.toLocaleString() + '</td><td>' + (r.cacheHitRate || 0) + '%</td><td style="font-weight:700;color:var(--cyan)">' + (r.credit || 0) + '</td><td>' + (r.creditPerReq || 0) + ' / ' + (r.costPer1k || 0) + '</td><td>' + (r.avgTtfbMs || 0) + 'ms / ' + (r.tokensPerSec || 0) + ' t/s</td></tr>'
      ).join('') || '<tr><td colspan="8">\u5C1A\u65E0\u6A21\u578B\u6D88\u8017\u8BB0\u5F55</td></tr>';
    }
    async function resetUsage() { if (!(await askConfirm('\u786E\u8BA4\u6E05\u7A7A\u5168\u90E8\u7EDF\u8BA1\u8D26\u672C\u5417\uFF1F'))) return; await api('/stats/reset', { method: 'POST' }); toast('\u5DF2\u6E05\u7A7A'); loadUsage(); }

    async function copyText(text, label) {
      const value = String(text ?? '');
      if (typeof window.__wb2aCopyText === 'function') {
        window.__wb2aCopyText(value, label);
        toast('\u5DF2\u590D\u5236 ' + label);
        return true;
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(value);
          toast('\u5DF2\u590D\u5236 ' + label);
          return true;
        } catch (_) {}
      }
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      let ok = false;
      try {
        ta.focus({ preventScroll: true });
        ta.select();
        ta.setSelectionRange(0, value.length);
        ok = document.execCommand('copy');
      } catch (_) {
        ok = false;
      } finally {
        document.body.removeChild(ta);
      }
      if (ok) {
        toast('\u5DF2\u590D\u5236 ' + label);
        return true;
      }
      askPrompt('\u65E0\u6CD5\u81EA\u52A8\u5199\u5165\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u590D\u5236 ' + label + ':', value);
      return false;
    }
    let _guideCopyList = [];
    async function copyGuide(idx, btnEl) {
      const item = _guideCopyList[idx];
      if (item) {
        const ok = await copyText(item.copy, item.title);
        if (ok && btnEl) {
          const orig = btnEl.innerHTML;
          btnEl.innerHTML = '\u2713 \u5DF2\u590D\u5236';
          btnEl.style.color = '#059669';
          btnEl.style.borderColor = '#a7f3d0';
          setTimeout(() => {
            btnEl.innerHTML = orig;
            btnEl.style.color = '';
            btnEl.style.borderColor = '';
          }, 1800);
        }
      }
    }

    function renderGuideCards(base) {
      const el = document.getElementById('guideCardsGrid'); if (!el) return;
      _guideCopyList = [
        { title: 'OpenAI Chat \u534F\u8BAE (Cline / Cherry / Roo / Cursor)', val: base + '/v1', copy: base + '/v1', tip: 'Base URL \u586B\u5165\u6B64\u5730\u5740\uFF0CKey \u7559\u7A7A\u6216\u586B\u914D\u7F6E\u503C\uFF1B\u52A0 ?bare=true \u8FD4\u56DE\u65E0\u524D\u7F00\u6A21\u578B\u540D' },
        { title: 'Claude Code CLI (Anthropic /v1/messages)', val: 'ANTHROPIC_BASE_URL=' + base, copy: '$env:ANTHROPIC_BASE_URL="' + base + '" ; $env:ANTHROPIC_API_KEY="sk-local"', tip: '\u652F\u6301 count_tokens \u4E0E\u6D41\u5F0F\u9519\u5E27\uFF0C\u5EFA\u8BAE\u5728\u300C\u6A21\u578B\u4E0E\u522B\u540D\u300D\u4E2D\u5F00\u542F Claude Code \u6620\u5C04' },
        { title: 'Codex CLI (OpenAI Responses /v1/responses)', val: base + '/v1/responses', copy: base + '/v1', tip: '\u539F\u751F\u652F\u6301 reasoning_effort \u4E0E tool_call \u8F6C\u6362\uFF0CBase URL \u540C\u586B /v1' },
        { title: '\u5065\u5EB7\u63A2\u9488 / \u516C\u5F00\u72B6\u6001\u4E0E\u89C6\u9891\u751F\u6210', val: base + '/healthz', copy: base + '/healthz', tip: '\u89C6\u9891\u751F\u6210: ' + base + '/v1/videos/generations \xB7 \u516C\u5F00\u95E8\u6237: ' + base + '/portal' }
      ];
      el.innerHTML = _guideCopyList.map((c, idx) =>
        '<div class="guide-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
            '<strong style="font-size:12px;color:#1e3a8a">' + escapeHtml(c.title) + '</strong>' +
            '<button class="btn btn-sm" onclick="copyGuide(' + idx + ', this)">\u{1F4CB} \u590D\u5236</button>' +
          '</div>' +
          '<div style="font-family:Consolas,monospace;font-size:11px;color:#2563eb;word-break:break-all;margin-bottom:5px;background:#ffffff;padding:4px 8px;border-radius:6px;border:1px solid #e2e8f0">' + escapeHtml(c.val) + '</div>' +
          '<div style="font-size:11px;color:#64748b">' + escapeHtml(c.tip) + '</div>' +
        '</div>'
      ).join('');
    }

    function renderSettings() {
      const c = state.config || {};
      document.getElementById('cfgApiKey').value = c.apiKey || '';
      document.getElementById('cfgProxy').value = c.proxy || '';
      document.getElementById('cfgMaxCN').value = c.maxInFlightCN || 3;
      document.getElementById('cfgMaxGlobal').value = c.maxInFlightGlobal || 2;
      document.getElementById('cfgQueueTimeout').value = c.queueTimeoutMs ?? 60000;
      document.getElementById('cfgIdleTimeout').value = c.streamIdleTimeoutMs ?? 90000;
      document.getElementById('cfgPromptMode').value = c.promptMode || 'none';
      document.getElementById('cfgDeviceToken').value = c.deviceTokenPath || '';
      document.getElementById('cfgPromptText').value = c.promptText || '';
      document.getElementById('cfgAutoCheckin').checked = c.autoCheckin !== false;
      document.getElementById('cfgAutoTravel').checked = c.autoTravel !== false;
      document.getElementById('cfgAutoTasks').checked = c.autoTasks !== false;
      document.getElementById('cfgAutoRefresh').checked = c.autoRefreshToken !== false;
      document.getElementById('cfgPortalHome').checked = Boolean(c.portalAsHome);

      const sch = c.schedule || {};
      document.getElementById('schCheckin').value = (sch.checkinHours || [9,21]).join(', ');
      document.getElementById('schTravel').value = (sch.travelHours || [9,21]).join(', ');
      document.getElementById('schTasks').value = (sch.tasksHours || [11]).join(', ');
      document.getElementById('schSchool').value = (sch.schoolHours || [12]).join(', ');
      document.getElementById('schCat').value = (sch.catHours || [1]).join(', ');
      document.getElementById('schKeepalive').value = (sch.keepaliveHours || [22]).join(', ');

      document.getElementById('pwStatusBadge').textContent = state.auth?.hasPassword ? '\u5DF2\u5F00\u542F\u5BC6\u7801\u9501\u5B9A' : '\u514D\u5BC6\u5355\u673A\u6A21\u5F0F';
      document.getElementById('pwStatusBadge').className = 'tag ' + (state.auth?.hasPassword ? 'tag-warn' : 'tag-cn');

      const wl = c.ipWhitelist || {};
      document.getElementById('ipWlEnabled').checked = Boolean(wl.enabled);
      document.getElementById('ipWlLocal').checked = wl.allowLocalhost !== false;
      document.getElementById('ipWlList').value = (wl.allowedIPs || []).join('\\n');
      const net = state.runtimeNetwork || {};
      document.getElementById('ipRuntimeInfo').textContent = '\u5F53\u524D\u6765\u8BBF IP: ' + (net.clientIP || '-') + ' | \u672C\u673A\u7F51\u5361: ' + ((net.detectedIPs || []).join(', ') || '-');

      const al = c.alerts || {};
      document.getElementById('alertEnabled').checked = Boolean(al.enabled);
      document.getElementById('alertMinCredit').value = al.minCredit ?? 50;
      document.getElementById('alertHooks').value = (al.webhooks || []).join('\\n');
      const evSet = new Set(al.events || ['ban','401','cooling','low_credit']);
      document.querySelectorAll('.alert-evt').forEach(el => { el.checked = evSet.has(el.value); });

      renderGuideCards(getApiOrigin());
    }

    async function saveConfig() {
      const payload = {
        apiKey: document.getElementById('cfgApiKey').value.trim(),
        proxy: document.getElementById('cfgProxy').value.trim(),
        maxInFlightCN: Number(document.getElementById('cfgMaxCN').value) || 3,
        maxInFlightGlobal: Number(document.getElementById('cfgMaxGlobal').value) || 2,
        queueTimeoutMs: Number(document.getElementById('cfgQueueTimeout').value) || 0,
        streamIdleTimeoutMs: Number(document.getElementById('cfgIdleTimeout').value) || 90000,
        promptMode: document.getElementById('cfgPromptMode').value,
        deviceTokenPath: document.getElementById('cfgDeviceToken').value.trim(),
        promptText: document.getElementById('cfgPromptText').value,
        autoCheckin: document.getElementById('cfgAutoCheckin').checked,
        autoTravel: document.getElementById('cfgAutoTravel').checked,
        autoTasks: document.getElementById('cfgAutoTasks').checked,
        autoRefreshToken: document.getElementById('cfgAutoRefresh').checked,
        portalAsHome: document.getElementById('cfgPortalHome').checked
      };
      const res = await api('/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      state.config = res.config || payload;
      toast('\u6838\u5FC3\u53C2\u6570\u5DF2\u4FDD\u5B58\u5E76\u5373\u65F6\u751F\u6548');
    }

    async function saveScheduleConfig() {
      const parseHrs = id => document.getElementById(id).value.split(',').map(s => Number(s.trim())).filter(n => Number.isInteger(n) && n >= 0 && n <= 23);
      const res = await api('/config/schedule', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schedule: {
            checkinHours: parseHrs('schCheckin'),
            travelHours: parseHrs('schTravel'),
            tasksHours: parseHrs('schTasks'),
            schoolHours: parseHrs('schSchool'),
            catHours: parseHrs('schCat'),
            keepaliveHours: parseHrs('schKeepalive')
          }
        })
      });
      toast(res.message || '\u6392\u7A0B\u5DF2\u4FDD\u5B58');
    }

    async function saveWebPassword() {
      const password = document.getElementById('cfgWebPassword').value;
      const res = await api('/config/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      toast(res.message || '\u5B8C\u6210');
      loadStatus();
    }

    function addClientIP() {
      const ip = state.runtimeNetwork?.clientIP; if (!ip) return;
      const el = document.getElementById('ipWlList');
      const cur = el.value.split(/[\\r\\n,;]+/).map(s => s.trim()).filter(Boolean);
      if (!cur.includes(ip)) cur.push(ip);
      el.value = cur.join('\\n');
    }
    async function saveIPWhitelist() {
      const allowedIPs = document.getElementById('ipWlList').value.split(/[\\r\\n,;]+/).map(s => s.trim()).filter(Boolean);
      const res = await api('/config/ip_whitelist', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: document.getElementById('ipWlEnabled').checked, allowLocalhost: document.getElementById('ipWlLocal').checked, allowedIPs })
      });
      toast(res.message || res.error);
    }

    async function saveAlerts() {
      const events = Array.from(document.querySelectorAll('.alert-evt:checked')).map(x => x.value);
      const res = await api('/config/alerts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enabled: document.getElementById('alertEnabled').checked,
          minCredit: Number(document.getElementById('alertMinCredit').value || 50),
          webhooksText: document.getElementById('alertHooks').value,
          events
        })
      });
      toast(res.message || '\u544A\u8B66\u5DF2\u4FDD\u5B58');
    }
    async function testAlerts() { const res = await api('/config/alerts/test', { method: 'POST' }); toast(res.message || res.error); }

    async function checkUpdate() {
      document.getElementById('updateInfoSpan').textContent = '\u6B63\u5728\u68C0\u67E5 GitHub \u7248\u672C...';
      const res = await api('/system/update/check');
      if (!res.ok) document.getElementById('updateInfoSpan').textContent = res.error || '\u68C0\u67E5\u5931\u8D25';
      else document.getElementById('updateInfoSpan').innerHTML = '\u5F53\u524D v' + escapeHtml(res.currentVersion) + ' \xB7 \u6700\u65B0 <strong>' + escapeHtml(res.latestVersion) + '</strong> ' + (res.hasUpdate ? '<span class="tag tag-warn">\u6709\u65B0\u7248\u672C</span>' : '<span class="tag tag-cn">\u5DF2\u662F\u6700\u65B0</span>');
    }

    let cachedAdminUsers = [];
    async function loadAdminUsers() {
      const res = await api('/admin/users'); if (!res.ok) return;
      cachedAdminUsers = res.users || [];
      document.getElementById('allowRegChk').checked = Boolean(res.allowRegister);
      document.getElementById('adminUsersTbody').innerHTML = cachedAdminUsers.map(u => {
        const isAdm = u.role === 'admin';
        const allowed = Array.isArray(u.allowedModels) ? u.allowedModels : [];
        const permTag = isAdm
          ? '<span class="tag tag-gl">\u5168\u90E8\u6A21\u578B</span>'
          : (u.modelScope === 'custom'
            ? '<span class="tag tag-warn" title="' + escapeHtml(allowed.join(', ')) + '">\u81EA\u5B9A\u4E49 (' + allowed.length + '\u4E2A)</span>'
            : (u.modelScope === 'free_only'
              ? '<span class="tag tag-cn" title="' + escapeHtml(allowed.join(', ')) + '">\u4EC5\u514D\u8D39' + (allowed.length ? ' +' + allowed.length + '\u6307\u5B9A' : '') + '</span>'
              : '<span class="tag tag-gl">\u4E0D\u9650\u6A21\u578B</span>'));
        return '<tr><td><strong>' + escapeHtml(u.username) + '</strong></td><td>' + u.role + '</td><td>' + permTag + '</td><td style="font-family:monospace;font-size:11px">' + escapeHtml(u.apiKey) + '</td><td>' + (u.usedCreditToday||0) + ' / ' + (u.dailyCreditLimit || '\u4E0D\u9650') + '</td><td>' + (u.rpm || '\u4E0D\u9650') + '</td><td><span class="tag ' + (u.disabled ? 'tag-err' : 'tag-cn') + '">' + (u.disabled ? '\u7981\u7528' : '\u6B63\u5E38') + '</span></td>' +
        '<td style="display:flex;gap:4px;flex-wrap:wrap">' +
          '<button class="btn btn-sm" onclick="adminResetKey(\\'' + u.username + '\\')">\u91CD\u7F6EKey</button>' +
          '<button class="btn btn-sm" onclick="adminSetQuota(\\'' + u.username + '\\')">\u914D\u989D</button>' +
          (!isAdm ? '<button class="btn btn-sm" onclick="adminEditPermissions(\\'' + u.username + '\\')">\u6A21\u578B\u6743\u9650</button>' : '') +
          (u.username !== 'admin' ? '<button class="btn btn-sm btn-amber" onclick="adminToggleUser(\\'' + u.username + '\\',' + (!u.disabled) + ')">' + (u.disabled ? '\u542F\u7528' : '\u7981\u7528') + '</button><button class="btn btn-sm btn-pink" onclick="adminDeleteUser(\\'' + u.username + '\\')">\u5220</button>' : '') +
        '</td></tr>';
      }).join('');
    }
    async function createTenantUser() {
      const role = document.getElementById('newUserRole').value;
      const modelScope = role === 'admin' ? 'all' : (document.getElementById('newUserModelScope')?.value || 'custom');
      const allowedRaw = document.getElementById('newUserAllowedModels')?.value || '';
      const allowedModels = role === 'admin' ? [] : allowedRaw.split(/[\\n,\uFF0C]+/).map(s => s.trim()).filter(Boolean);
      if (modelScope === 'custom' && role !== 'admin' && allowedModels.length === 0) {
        toast('\u81EA\u5B9A\u4E49\u6A21\u5F0F\u4E0B\u8BF7\u586B\u5199\u5141\u8BB8\u7684\u6A21\u578B\uFF08\u6216\u7528\u300C\u5206\u4EAB\u81EA\u5B9A\u4E49 Key\u300D\u70B9\u9009\uFF09');
        return;
      }
      const res = await api('/admin/users/create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: document.getElementById('newUserName').value.trim(), password: document.getElementById('newUserPass').value, role, modelScope, allowedModels, dailyCreditLimit: Number(document.getElementById('newUserQuota').value || 0), rpm: Number(document.getElementById('newUserRpm').value || 0) }) });
      toast(res.ok ? '\u79DF\u6237\u521B\u5EFA\u6210\u529F (Key: ' + (res.user?.apiKey || '') + ')' : (res.error || '\u5931\u8D25')); loadAdminUsers();
    }
    let dshPermModalMode = 'share';
    let dshShareBundleText = '';
    function parseDshPermList(raw) {
      return String(raw || '').split(/[\\n,\uFF0C]+/).map(s => s.trim()).filter(Boolean);
    }
    function getAllDshSelectableModels() {
      const seen = new Set();
      const out = [];
      const add = (id, rate, isFree) => {
        const clean = String(id || '').trim();
        if (!clean || seen.has(clean.toLowerCase())) return;
        seen.add(clean.toLowerCase());
        out.push({ id: clean, rate: String(rate || ''), isFree: Boolean(isFree) || clean === 'auto-free' || clean === 'free' || /^x?0(\\.0+)?$/i.test(String(rate || '').trim()) });
      };
      for (const m of (state.models || [])) {
        add(m.id, m.credits || m.rate || '', m.isFree);
      }
      if (out.length === 0) {
        add('auto-free', 'x0.00', true);
        add('global:deepseek-v4.1-flash', 'x0.00', true);
        add('global:hy4flash-free', 'x0.00', true);
        add('cn:hy4flash-free', 'x0.00', true);
        add('global:quick-answer', 'x0.00', true);
        add('global:deepseek-v4.1-flash-sg', 'x0.11', false);
        add('cn:deepseek-v4.1-flash', 'x0.11', false);
        add('cn:glm-5.3', 'x0.69', false);
        add('global:gpt-6.1-sol', 'x1.33', false);
      }
      return out;
    }
    function closeDshPermModal() {
      document.getElementById('userPermModal')?.classList.add('hidden');
    }
    function onDshPermScopeChange() {
      const sc = document.getElementById('dshPermScope')?.value || 'custom';
      const sec = document.getElementById('dshPermModelsSection');
      if (sec) sec.classList.toggle('hidden', sc === 'all');
    }
    function renderDshPermChips() {
      const box = document.getElementById('dshPermChips');
      if (!box) return;
      const selList = parseDshPermList(document.getElementById('dshPermAllowedInput')?.value);
      const selSet = new Set(selList.map(x => x.toLowerCase()));
      const q = String(document.getElementById('dshPermSearch')?.value || '').trim().toLowerCase();
      const all = getAllDshSelectableModels();
      const list = q ? all.filter(m => m.id.toLowerCase().includes(q)) : all;
      const lbl = document.getElementById('dshPermCountLabel');
      if (lbl) lbl.textContent = '\u5DF2\u9009 ' + selList.length + ' / \u5171 ' + all.length + ' \u4E2A\u6A21\u578B';
      box.innerHTML = list.map(m => {
        const active = selSet.has(m.id.toLowerCase());
        const style = active
          ? 'background:#f59e0b33;border-color:#f59e0b;color:#b45309;font-weight:600'
          : (m.isFree ? 'background:#10b98118;border-color:#10b98166' : '');
        const tag = m.rate ? ' [' + escapeHtml(m.rate) + ']' : '';
        return '<button type="button" class="btn btn-sm" style="' + style + '" onclick="toggleDshPermChip(\\'' + escapeHtml(m.id) + '\\')">' + (active ? '\u2713 ' : '+ ') + escapeHtml(m.id) + tag + '</button>';
      }).join('');
    }
    function toggleDshPermChip(id) {
      const inp = document.getElementById('dshPermAllowedInput');
      if (!inp) return;
      const arr = parseDshPermList(inp.value);
      const idx = arr.findIndex(x => x.toLowerCase() === id.toLowerCase());
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(id);
      inp.value = arr.join(', ');
      renderDshPermChips();
    }
    function selectDshPermChips(mode) {
      const inp = document.getElementById('dshPermAllowedInput');
      if (!inp) return;
      if (mode === 'clear') { inp.value = ''; renderDshPermChips(); return; }
      const q = String(document.getElementById('dshPermSearch')?.value || '').trim().toLowerCase();
      const all = getAllDshSelectableModels();
      let targets = all;
      if (mode === 'all') targets = q ? all.filter(m => m.id.toLowerCase().includes(q)) : all;
      else if (mode === 'free') targets = all.filter(m => m.isFree);
      else if (mode === 'global') targets = all.filter(m => m.id.toLowerCase().startsWith('global:'));
      else if (mode === 'cn') targets = all.filter(m => m.id.toLowerCase().startsWith('cn:'));
      const cur = parseDshPermList(inp.value);
      const seen = new Set(cur.map(x => x.toLowerCase()));
      for (const m of targets) {
        if (!seen.has(m.id.toLowerCase())) { seen.add(m.id.toLowerCase()); cur.push(m.id); }
      }
      inp.value = cur.join(', ');
      renderDshPermChips();
    }
    async function copyDshShareBundle() {
      if (!dshShareBundleText) return;
      await copyText(dshShareBundleText, '\u5206\u4EAB\u4FE1\u606F');
    }
    async function quickShareFreeKey() {
      if (!state.models || state.models.length === 0) await loadModels();
      dshPermModalMode = 'share';
      dshShareBundleText = '';
      document.getElementById('userPermModalTitle').textContent = '\u{1F381} \u5206\u4EAB Key\uFF08\u81EA\u5B9A\u4E49\u53EF\u9009\u5168\u90E8\u6A21\u578B\uFF09';
      document.getElementById('dshPermShareFields').classList.remove('hidden');
      document.getElementById('dshPermUsername').value = 'share_' + Math.random().toString(36).slice(2, 7);
      document.getElementById('dshPermPassword').value = 'wb_' + Math.random().toString(36).slice(2, 10);
      document.getElementById('dshPermQuota').value = '0';
      document.getElementById('dshPermRpm').value = '20';
      document.getElementById('dshPermScope').value = 'custom';
      document.getElementById('dshPermAllowedInput').value = document.getElementById('newUserAllowedModels')?.value || '';
      document.getElementById('dshPermSearch').value = '';
      document.getElementById('dshPermResultBox').classList.add('hidden');
      document.getElementById('dshPermSubmitBtn').textContent = '\u751F\u6210\u5171\u4EAB Key';
      onDshPermScopeChange();
      renderDshPermChips();
      document.getElementById('userPermModal').classList.remove('hidden');
    }
    async function adminEditPermissions(username) {
      if (!state.models || state.models.length === 0) await loadModels();
      const cur = cachedAdminUsers.find(u => u.username === username) || {};
      dshPermModalMode = 'edit';
      dshShareBundleText = '';
      document.getElementById('userPermModalTitle').textContent = '\u{1F6E1}\uFE0F \u7F16\u8F91\u6A21\u578B\u6743\u9650: ' + username;
      document.getElementById('dshPermShareFields').classList.add('hidden');
      document.getElementById('dshPermUsername').value = username;
      document.getElementById('dshPermScope').value = (cur.modelScope === 'custom' || cur.modelScope === 'free_only') ? cur.modelScope : 'all';
      document.getElementById('dshPermAllowedInput').value = Array.isArray(cur.allowedModels) ? cur.allowedModels.join(', ') : '';
      document.getElementById('dshPermSearch').value = '';
      document.getElementById('dshPermResultBox').classList.add('hidden');
      document.getElementById('dshPermSubmitBtn').textContent = '\u4FDD\u5B58\u6743\u9650';
      onDshPermScopeChange();
      renderDshPermChips();
      document.getElementById('userPermModal').classList.remove('hidden');
    }
    async function submitDshPermModal() {
      const username = (document.getElementById('dshPermUsername')?.value || '').trim();
      const modelScope = document.getElementById('dshPermScope')?.value || 'custom';
      const allowedModels = parseDshPermList(document.getElementById('dshPermAllowedInput')?.value);
      if (!username) { toast('\u8BF7\u8F93\u5165\u7528\u6237\u540D'); return; }
      if (modelScope === 'custom' && allowedModels.length === 0) {
        toast('\u81EA\u5B9A\u4E49\u6A21\u5F0F\u4E0B\u8BF7\u81F3\u5C11\u9009\u62E9 1 \u4E2A\u6A21\u578B\uFF08\u53EF\u70B9\u300C\u4EC5\u9009\u514D\u8D39\u300D\u6216\u300C\u5168\u9009\u5F53\u524D\u300D\uFF09');
        return;
      }
      if (dshPermModalMode === 'share') {
        const password = (document.getElementById('dshPermPassword')?.value || '').trim() || ('wb_' + Math.random().toString(36).slice(2, 10));
        const dailyCreditLimit = Number(document.getElementById('dshPermQuota')?.value || 0);
        const rpm = Number(document.getElementById('dshPermRpm')?.value || 0);
        const res = await api('/admin/users/create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password, role: 'user', modelScope, allowedModels, apiOnly: true, dailyCreditLimit, rpm }) });
        if (!res.ok) { toast(res.error || '\u521B\u5EFA\u5171\u4EAB Key \u5931\u8D25'); return; }
        const desc = modelScope === 'custom' ? ('\u81EA\u5B9A\u4E49 (' + allowedModels.join(', ') + ')') : (modelScope === 'free_only' ? ('\u4EC5\u514D\u8D39\u6A21\u578B' + (allowedModels.length ? ' + ' + allowedModels.join(', ') : '')) : '\u4E0D\u9650\u6A21\u578B');
        dshShareBundleText = 'Base URL: ' + location.origin + '/v1\\nAPI Key: ' + res.user.apiKey + '\\n\u5141\u8BB8\u6A21\u578B: ' + desc;
        document.getElementById('dshPermShareSummary').textContent = dshShareBundleText;
        document.getElementById('dshPermResultBox').classList.remove('hidden');
        loadAdminUsers();
      } else {
        const res = await api('/admin/users/permissions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, modelScope, allowedModels }) });
        toast(res.ok ? '\u6A21\u578B\u6743\u9650\u5DF2\u66F4\u65B0' : (res.error || '\u66F4\u65B0\u5931\u8D25'));
        if (res.ok) { closeDshPermModal(); loadAdminUsers(); }
      }
    }
    async function adminToggleUser(username, disabled) { await api('/admin/users/toggle', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, disabled }) }); loadAdminUsers(); }
    async function adminResetKey(username) { await api('/admin/users/reset_key', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username }) }); toast('Key \u5DF2\u91CD\u7F6E'); loadAdminUsers(); }
    async function adminDeleteUser(username) { if (!(await askConfirm('\u5220\u9664\u7528\u6237 ' + username + ' ?'))) return; await api('/admin/users/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username }) }); loadAdminUsers(); }
    async function adminSetQuota(username) {
      const q = await askPrompt('\u8F93\u5165\u6BCF\u65E5\u79EF\u5206\u4E0A\u9650 (0 \u8868\u793A\u4E0D\u9650):', '100'); if (q === null) return;
      const r = await askPrompt('\u8F93\u5165\u6BCF\u5206\u949F\u8BF7\u6C42 RPM \u4E0A\u9650 (0 \u8868\u793A\u4E0D\u9650):', '30'); if (r === null) return;
      await api('/admin/users/quota', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, dailyCreditLimit: Number(q), rpm: Number(r) }) });
      loadAdminUsers();
    }
    async function toggleAllowRegister(val) { await api('/admin/system/allow_register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ allowRegister: val }) }); }

    async function checkDsh() {
      const box = document.getElementById('dshCheckBox');
      const res = await api('/dsh/check');
      if (!res.ok) { box.textContent = '\u68C0\u6D4B\u5931\u8D25'; return; }
      box.innerHTML = '\u63D2\u4EF6\u5B89\u88C5: <span class="tag ' + (res.installedInProfile ? 'tag-cn' : 'tag-err') + '">' + (res.installedInProfile ? '\u5DF2\u5B89\u88C5' : '\u672A\u6CE8\u518C') + '</span> | Patch baseURL: <span class="tag ' + (res.baseUrlMatched ? 'tag-cn' : 'tag-warn') + '">' + (res.baseUrlMatched ? '\u5DF2\u5BF9\u9F50 (' + escapeHtml(res.expectedBaseUrl) + ')' : '\u672A\u5BF9\u9F50') + '</span>';
    }
    async function syncDsh() { const res = await api('/dsh/sync', { method: 'POST' }); toast(res.message || '\u5B8C\u6210'); checkDsh(); }

    loadStatus(false);
    setInterval(() => loadStatus(false), 30000);
  </script>
</body>
</html>`}function _(n,e,t){n.writableEnded||(n.headersSent||n.writeHead(e,{"Content-Type":"application/json; charset=utf-8"}),n.end(JSON.stringify(t)))}function Hn(n,e=25*1024*1024){return new Promise(t=>{let s=[],a=0;n.on("data",o=>{a+=o.length,a<=e&&s.push(o)}),n.on("end",()=>{t(Buffer.concat(s))}),n.on("error",()=>t(Buffer.alloc(0)))})}async function H(n){let e=await Hn(n);if(!e||e.length===0)return{};try{return JSON.parse(e.toString("utf8"))}catch{return{}}}function Gs(){return{count:0,enabledCount:0,healthyCount:0,remain:0,total:0,used:0,baseRemain:0,bonusRemain:0,purchasedRemain:0,expiringRemain:0}}function Nn(n,e,t,s){n.count+=1,!e.disabled&&!e.manualDisabled&&(n.enabledCount+=1,s||(n.healthyCount+=1)),t&&!t.error&&(n.remain+=Number(t.remain||0),n.total+=Number(t.total||0),n.used+=Number(t.used||0),n.baseRemain+=Number(t.baseRemain||0),n.bonusRemain+=Number(t.bonusRemain||0),n.purchasedRemain+=Number(t.purchasedRemain||0),n.expiringRemain+=Number(t.expiringRemain||0))}var $n=["","https://gh-proxy.com/","https://ghfast.top/","https://ghproxy.net/","https://edgeone.gh-proxy.com/"];function Ai(n=process.env){let e=String(n?.GH_PROXY||n?.UPDATE_MIRROR||"").trim();if(!e)return[...$n];let t=e.endsWith("/")?e:`${e}/`;return[t,...$n.filter(s=>s!==t)]}function qs(n){let e=String(n||"").trim().replace(/^v/i,"");if(!e)return null;let t=e.indexOf("+");t>=0&&(e=e.slice(0,t));let s="",a=e.indexOf("-");a>=0&&(s=e.slice(a+1),e=e.slice(0,a));let o=e.split(".").map(i=>Number(i.trim()));return o.length===0||o.length>4||o.some(i=>!Number.isInteger(i)||i<0)?null:{major:o[0]||0,minor:o[1]||0,patch:o[2]||0,pre:s}}function zt(n,e){let t=qs(n),s=qs(e);if(!t||!s){let a=String(n||"").trim().replace(/^v/i,""),o=String(e||"").trim().replace(/^v/i,"");return a===o?0:a>o?1:-1}for(let a of["major","minor","patch"])if(t[a]!==s[a])return t[a]>s[a]?1:-1;return t.pre===s.pre?0:t.pre?s.pre&&t.pre>s.pre?1:-1:1}function Si(n,e=ot){let t=String(n||""),s=/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi,a=null,o;for(;(o=s.exec(t))!==null;){let i=o[1],l=i.match(/href=["']([^"']*\/releases\/tag\/([^"'/#?]+))["']/i),c=i.match(/<title[^>]*>([\s\S]*?)<\/title>/i),r=i.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i),d=l?l[2].trim():"",u=c?c[1].trim():d;!d&&u&&qs(u)&&(d=/^v/i.test(u)?u:`v${u}`),d&&(!a||zt(d,a.latestVersion)>0)&&(a={latestVersion:d,releaseTitle:u||d,releaseNotes:"\u5DF2\u901A\u8FC7 Release \u8BA2\u9605\u955C\u50CF\u6E90\u68C0\u6D4B\u5230\u6700\u65B0\u7248\u672C\u3002",releaseUrl:l?l[1].trim():`https://github.com/${e}/releases/tag/${d}`,publishedAt:r?r[1].trim():""})}if(!a)throw new Error("Atom feed \u4E2D\u672A\u5305\u542B\u6709\u6548 Release \u6807\u7B7E");return a}async function Ci({githubRepo:n=ot,currentVersion:e=te,fetchImpl:t=fetch,mirrors:s=Ai(),apiUrl:a=`https://api.github.com/repos/${n}/releases/latest`,tagsUrl:o=`https://api.github.com/repos/${n}/tags?per_page=1`,atomUrl:i=`https://github.com/${n}/releases.atom`,timeoutMs:l=5e3}={}){let c=[],r=!1,d={Accept:"application/vnd.github.v3+json","User-Agent":"dsh-workbuddy2api-updater"},u={Accept:"application/atom+xml, application/xml, text/xml","User-Agent":"dsh-workbuddy2api-updater"};for(let p of s){if(p.includes("ghfast.top")||p.includes("ghproxy.net")||p.includes("edgeone.gh-proxy.com"))continue;let h=p?`${p}${a}`:a,w=p?`API \u955C\u50CF (${p})`:"GitHub API \u76F4\u8FDE";try{let y=await t(h,{headers:d,signal:AbortSignal.timeout(l)});if(y.status===404){let A=p?`${p}${o}`:o,I=await(await t(A,{headers:d,signal:AbortSignal.timeout(l)})).json().catch(()=>[]),R=Array.isArray(I)&&I[0]?.name?I[0].name:`v${e}`;return{ok:!0,currentVersion:e,latestVersion:R,hasUpdate:zt(R,e)>0,repoUrl:`https://github.com/${n}`,releaseNotes:"\u5F53\u524D\u4ED3\u5E93\u6682\u65E0\u6B63\u5F0F Release\uFF0C\u5DF2\u8BFB\u53D6\u6700\u65B0 Git Tag\u3002"}}if(!y.ok){c.push(`${w}: HTTP ${y.status}`);continue}let v=await y.json(),C=String(v?.tag_name||"").trim();if(!C){c.push(`${w}: \u7F3A\u5C11 tag_name`);continue}return{ok:!0,currentVersion:e,latestVersion:C,hasUpdate:zt(C,e)>0,releaseTitle:v.name||C,releaseNotes:v.body||"",releaseUrl:v.html_url||`https://github.com/${n}/releases`,publishedAt:v.published_at||""}}catch(y){p||(r=!0),c.push(`${w}: ${y?.message||String(y)}`)}}for(let p of s){if(!p&&r)continue;let h=p?`${p}${i}`:i,w=p?`Atom \u955C\u50CF (${p})`:"Releases Atom \u76F4\u8FDE";try{let y=await t(h,{headers:u,signal:AbortSignal.timeout(l)});if(!y.ok){c.push(`${w}: HTTP ${y.status}`);continue}let v=await y.text(),C=Si(v,n);return{ok:!0,currentVersion:e,...C,hasUpdate:zt(C.latestVersion,e)>0}}catch(y){c.push(`${w}: ${y?.message||String(y)}`)}}return{ok:!1,currentVersion:e,repoUrl:`https://github.com/${n}`,error:`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25: ${c.join("; ")}`}}function Un(n,e){let{scheduler:t,client:s,ledger:a,loopback:o,configStore:i,userManager:l,alertManager:c}=e,r=t.store,d=new Map,u=new Map,p=2e4;function h(g,m){if(!g||!m)return;let f=new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10);u.set(g,{date:f,ok:!!m.ok,status:m.status||(m.ok?"SUCCESS":"FAIL"),message:m.message||""}),t.recordCheckinResult?.(g,m)}async function w(g,m=!1){if(!g)return null;let f=g.account.uid,b=d.get(f);if(!m&&b&&Date.now()-b.fetchedAt<p)return b.data;try{let k=await s.fetchBalance(g);return g.balance=k,d.set(f,{data:k,fetchedAt:Date.now()}),t.updateAccountCredits(f,k.remain,k.expiringRemain,k.earliestExpireAt),t.reenableIfCredits(f,k.remain),c?.notifyLowCredit(f,g.account.nickname,k.remain),k}catch(k){return b?b.data:g.balance&&typeof g.balance.remain=="number"&&!g.balance.error?{...g.balance,stale:!0,error:k.message}:{remain:0,total:0,used:0,baseRemain:0,bonusRemain:0,purchasedRemain:0,expiringRemain:0,packCount:0,activePackCount:0,packages:[],error:k.message,fetchedAt:Date.now()}}}let y=g=>{g?d.delete(g):d.clear()},v=()=>i?i.getAll():{},C=(g,m)=>{if(!l)return!0;let f=l.checkWebAuth(g);return f.ok?f.user?.role!=="admin"?(_(m,403,{ok:!1,error:"\u9700\u8981\u7BA1\u7406\u5458\u6743\u9650"}),!1):!0:(_(m,401,{ok:!1,authRequired:!0,error:"\u8BF7\u5148\u767B\u5F55\u63A7\u5236\u53F0"}),!1)},A=[{path:"/plugins/dsh-workbuddy2api/status",handler:async(g,m)=>{let f=new URL(g.url,"http://localhost"),b=f.searchParams.get("refresh")==="1",k=f.searchParams.get("date")||"",T=l?l.checkWebAuth(g):{ok:!0,user:{username:"admin",role:"admin"}};if(l&&!T.ok){_(m,401,{ok:!1,authRequired:!0,error:"\u8BF7\u5148\u767B\u5F55\u63A7\u5236\u53F0"});return}let x=!!(l&&T.user?.role!=="admin"),S=r.getAll(),E=r.getActive(),B={all:Gs(),cn:Gs(),global:Gs()},D=new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10),N=await Promise.all(S.map(async G=>{let se=G.account.uid,Y=await w(G,b&&!t.isAccountUnavailable(G)),ve=t.getAccountDiagnostics(se),me=G.auth?.realm==="global"?"global":"cn",ye=u.get(se);return Nn(B.all,G,Y,ve.coolingDown),Nn(B[me],G,Y,ve.coolingDown),{uid:se,nickname:G.account.nickname,realm:G.auth.realm,enterpriseId:G.account.enterpriseId||"",provider:G.account.provider||"",disabled:!!G.disabled,disabledReason:G.disabledReason||"",manualDisabled:!!G.manualDisabled,manualDisabledReason:G.manualDisabledReason||"",source:G.source||"",inFlight:ve.inFlight,coolingDown:ve.coolingDown,diagnostics:ve,expiresAt:G.auth.expiresAt,updatedAt:G.updatedAt,balance:Y,checkinState:ye&&ye.date===D?ye:null}})),Q=!x&&E?await w(E,b):null,U=v(),K=x?[]:N;_(m,200,{ok:!0,serviceVersion:te,activeUid:x?"":r.activeUid,accounts:K,balance:Q,summary:x?null:B,gatewayPort:o.actualPort||o.preferredPort,aliases:x?{}:{...we,...U.aliases||{}},modelRoutes:x?{}:U.modelRoutes||{},autoFreeEnabled:U.autoFreeEnabled!==!1,freeCandidates:x?[]:o.getFreeModelCandidates(),enabledModels:x?[]:U.enabledModels||Array.from(o.enabledModels),freeModels:x?[]:U.freeModels||[],discoveredModelsCount:o.discoveredModels?.length||0,inFlightRequests:x?[]:t.getInFlightRequests(),wafIpBlocked:x?!1:t.wafIPGate.active(),degradeActive:x?!1:t.degradeGate.active(),runtimeNetwork:x?{}:{detectedIPs:Ns(),clientIP:ut(g)},auth:{hasPassword:l?l.hasWebPassword():!1,authenticated:T.ok,currentUser:T.user||null,allowRegister:!!U.allowRegister},alertHistory:x?[]:c?.history||[],config:x?{}:U,stats:x?{}:a.getStats(o.getModelCatalogMap(),k)})}},{path:"/plugins/dsh-workbuddy2api/accounts/switch",handler:async(g,m)=>{let f=await H(g),b=r.setActive(f.uid);_(m,200,{ok:b,activeUid:r.activeUid})}},{path:"/plugins/dsh-workbuddy2api/accounts/add",handler:async(g,m)=>{try{let f=await H(g),b=(f.accessToken||f.token||f.refreshToken||"").trim(),k=(f.refreshToken||f.token||"").trim();if(!b&&!k){_(m,400,{ok:!1,error:"Token \u6216 Refresh Token \u4E0D\u80FD\u4E3A\u7A7A"});return}let T=Ie(b)||Ie(k)||{},x=f.uid||T.sub||T.uid||`user-${Date.now().toString(36)}`,S=(f.realm||"").toLowerCase();if(!S){let Q=String(T.iss||"").toLowerCase();S=Q.includes("codebuddy")||Q.includes("tencent")?"cn":"global"}let E=f.nickname||T.nickname||T.name||T.email||`Account-${String(x).slice(0,6)}`,B={account:{uid:String(x),nickname:String(E),enterpriseId:f.enterpriseId||"",provider:T.provider||""},auth:{realm:S==="cn"?"cn":"global",accessToken:b||k,refreshToken:k||b,expiresAt:T.exp?T.exp*1e3:Date.now()+72e5,domain:S==="cn"?"copilot.tencent.com":"www.workbuddy.ai"}},D=!1;if(B.auth.refreshToken)try{await s.refreshToken(B),D=!0}catch{}let N=null;try{N=await s.fetchBalance(B),B.auth.realm==="cn"&&(!N||N.remain<=0)&&(await le(B).catch(()=>{}),N=await s.fetchBalance(B).catch(()=>N))}catch(Q){if(!D)throw Q}N?(B.balance=N,d.set(B.account.uid,{data:N,fetchedAt:Date.now()}),t.updateAccountCredits(B.account.uid,N.remain,N.expiringRemain,N.earliestExpireAt),t.reenableIfCredits(B.account.uid,N.remain)):y(B.account.uid),r.upsert(B),_(m,200,{ok:!0,account:B,balance:N})}catch(f){_(m,400,{ok:!1,error:`\u8D26\u53F7\u51ED\u8BC1\u9A8C\u8BC1\u5931\u8D25: ${f.message}`})}}},{path:"/plugins/dsh-workbuddy2api/accounts/delete",handler:async(g,m)=>{let f=await H(g),b=r.delete(f.uid);y(f.uid),_(m,200,{ok:b})}},{path:"/plugins/dsh-workbuddy2api/accounts/import",handler:async(g,m)=>{try{let f=new URL(g.url,"http://localhost"),b=String(g.headers["content-type"]||"").toLowerCase(),k=await Hn(g),T=k,x=f.searchParams.get("realm")||"global";if(!(b.includes("application/zip")||b.includes("application/octet-stream")||k.length>=2&&k[0]===80&&k[1]===75)){let B=k.toString("utf8");if(b.includes("application/json")||B.trim().startsWith("{"))try{let D=JSON.parse(B);D.defaultRealm&&(x=D.defaultRealm),D.base64Zip?T=Buffer.from(D.base64Zip,"base64"):typeof D.content=="string"?T=D.content:T=B}catch{T=B}else T=B}let E=await Pn(T,r,s,x);y(),_(m,200,E)}catch(f){_(m,400,{ok:!1,error:`\u6279\u91CF\u5BFC\u5165\u5931\u8D25: ${f.message}`})}}},{path:"/plugins/dsh-workbuddy2api/accounts/export.zip",handler:async(g,m)=>{let f=Ln(r),b=new Date().toISOString().slice(0,10);m.writeHead(200,{"Content-Type":"application/zip","Content-Disposition":`attachment; filename="workbuddy2api-backup-${b}.zip"`,"Content-Length":String(f.length)}),m.end(f)}},{path:"/plugins/dsh-workbuddy2api/accounts/admin",handler:async(g,m)=>{try{let f=await H(g),{uid:b,action:k}=f,T=r.get(b);if(!T){_(m,404,{ok:!1,error:"\u8D26\u53F7\u672A\u627E\u5230"});return}if(k==="enable"){r.setDisabled(b,!1,""),t.clearCooldown(b),_(m,200,{ok:!0,message:`\u5DF2\u542F\u7528\u8D26\u53F7 ${T.account.nickname}`});return}if(k==="manualEnable"){r.setManualDisabled(b,!1,""),_(m,200,{ok:!0,message:`\u5DF2\u89E3\u9664\u8D26\u53F7 ${T.account.nickname} \u624B\u52A8\u505C\u7528`});return}if(k==="disable"){r.setManualDisabled(b,!0,f.reason||"\u624B\u52A8\u505C\u7528"),_(m,200,{ok:!0,message:`\u5DF2\u624B\u52A8\u505C\u7528\u8D26\u53F7 ${T.account.nickname}`});return}if(k==="revive"||k==="clearCooldown"){r.reviveAccount(b),t.clearCooldown(b),_(m,200,{ok:!0,message:`\u5DF2\u590D\u6D3B\u5E76\u89E3\u9664 ${T.account.nickname} \u81EA\u52A8\u7981\u7528/\u51B7\u5374\u72B6\u6001`});return}if(k==="refresh"){T.auth?.refreshToken&&(await s.refreshToken(T),r.upsert(T)),t.clearCooldown(b),y(b);let x=await w(T,!0);_(m,200,{ok:!0,message:"Token \u4E0E\u79EF\u5206\u5DF2\u5237\u65B0",balance:x});return}if(k==="trial"){let x=await xe(T,s);y(b),_(m,x.ok?200:400,x);return}_(m,400,{ok:!1,error:`\u672A\u77E5\u7BA1\u63A7\u52A8\u4F5C: ${k}`})}catch(f){_(m,500,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/accounts/update_token",handler:async(g,m)=>{try{let f=await H(g),{uid:b,accessToken:k,refreshToken:T}=f,x=r.get(b);if(!x){_(m,404,{ok:!1,error:"\u8D26\u53F7\u672A\u627E\u5230"});return}let S=String(k||"").trim(),E=String(T||"").trim();if(!S&&!E){_(m,400,{ok:!1,error:"\u5FC5\u987B\u63D0\u4F9B\u65B0 Access Token \u6216 Refresh Token"});return}let B=r.updateAccountToken(b,S||x.auth.accessToken,E||x.auth.refreshToken);B.auth.refreshToken&&!S&&(await s.refreshToken(B),r.upsert(B)),t.clearCooldown(b),y(b);let D=await w(B,!0);_(m,200,{ok:!0,message:`\u5DF2\u66F4\u65B0\u5E76\u6551\u6D3B\u8D26\u53F7 ${B.account.nickname}`,balance:D})}catch(f){_(m,400,{ok:!1,error:`\u51ED\u8BC1\u66F4\u65B0\u5931\u8D25: ${f.message}`})}}},{path:"/plugins/dsh-workbuddy2api/accounts/clear-all-cooldowns",handler:async(g,m)=>{let f=t.clearAllCooldowns();_(m,200,{ok:!0,cleared:f,message:`\u5DF2\u6E05\u7406 ${f} \u6761\u7194\u65AD\u51B7\u5374\u8BB0\u5F55`})}},{path:"/plugins/dsh-workbuddy2api/accounts/refresh-all",handler:async(g,m)=>{let f=await t.refreshAllTokens(!1);y(),_(m,200,{ok:!0,...f})}},{path:"/plugins/dsh-workbuddy2api/oauth/start",handler:async(g,m)=>{try{let f=await H(g),b=await Cn(f.realm||"cn",s);_(m,200,{ok:!0,...b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/oauth/poll",handler:async(g,m)=>{try{let f=await H(g),b=await In(f.realm||"cn",f.state,r,s),k=b.account?.uid||b.account?.account?.uid||"";b.success&&k&&(b.balance?(d.set(k,{data:b.balance,fetchedAt:Date.now()}),t.updateAccountCredits(k,b.balance.remain,b.balance.expiringRemain,b.balance.earliestExpireAt),t.reenableIfCredits(k,b.balance.remain)):y(k)),_(m,200,{ok:!0,...b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/invite/info",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("uid")||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}try{let T=await En(k,s);_(m,200,{ok:!0,uid:b,info:T})}catch(T){_(m,500,{ok:!1,message:T.message})}}},{path:"/plugins/dsh-workbuddy2api/invite/bind",handler:async(g,m)=>{let f=await H(g),b=f.uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await Mn(k,f.inviteCode,s);y(k.account.uid),_(m,T.ok?200:400,T)}},{path:"/plugins/dsh-workbuddy2api/checkin/history",handler:async(g,m)=>{let f=new Date(Date.now()+288e5).toISOString().slice(0,10),k=(i?i.getAll():{}).schedule?.checkinHours||[0,9,13,18,21],T=r.getAll().map(S=>{let E=t.checkinRecords?.get(S.account.uid)||u.get(S.account.uid);return{uid:S.account.uid,nickname:S.account.nickname||"",realm:S.auth?.realm==="global"?"global":"cn",disabled:!!S.disabled,checkin:E&&E.date===f?E:null}}),x=Array.isArray(t.checkinHistory)?[...t.checkinHistory].reverse():[];_(m,200,{ok:!0,hours:k,pendingToday:t.hasPendingCNCheckinToday?.()||0,retryIntervalMinutes:30,accounts:T,history:x})}},{path:"/plugins/dsh-workbuddy2api/checkin",handler:async(g,m)=>{let f=await H(g);if(f.all){let T=r.getAll().filter(S=>!S.disabled),x=[];for(let S of T)try{let E=await le(S);h(S.account.uid,E),x.push({uid:S.account.uid,nickname:S.account.nickname,...E})}catch(E){let B={ok:!1,status:"FAIL",message:E.message};h(S.account.uid,B),x.push({uid:S.account.uid,nickname:S.account.nickname,...B})}t.recordCheckinRun?.("manual",x),y(),_(m,200,{ok:!0,results:x,message:`\u5DF2\u5B8C\u6210 ${x.length} \u4E2A\u8D26\u53F7\u7B7E\u5230\u5DE1\u68C0`});return}let b=f.uid&&r.get(f.uid)||r.getActive();if(!b){_(m,400,{ok:!1,message:"\u65E0\u53EF\u7528\u8D26\u53F7"});return}let k=await le(b);h(b.account.uid,k),t.recordCheckinRun?.("manual_single",[{uid:b.account.uid,nickname:b.account.nickname,...k}]),y(b.account.uid),_(m,200,k)}},{path:"/plugins/dsh-workbuddy2api/trial/batch",handler:async(g,m)=>{let f=r.getAll().filter(k=>!t.isAccountUnavailable(k)&&k.auth?.realm==="global"),b=[];for(let k of f)try{let T=await xe(k,s);b.push({uid:k.account.uid,nickname:k.account.nickname,...T})}catch(T){b.push({uid:k.account.uid,nickname:k.account.nickname,ok:!1,error:T.message})}y(),_(m,200,{ok:!0,results:b})}},{path:"/plugins/dsh-workbuddy2api/usage",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("date")||"";_(m,200,{ok:!0,stats:a.getStats(o.getModelCatalogMap(),b),inFlightRequests:t.getInFlightRequests()})}},{path:"/plugins/dsh-workbuddy2api/logs",handler:async(g,m)=>{_(m,200,{ok:!0,logs:a.getRecentLogs(),inFlight:t.getInFlightRequests()})}},{path:"/plugins/dsh-workbuddy2api/playground/chat",handler:async(g,m)=>{let f=await H(g);if(!f||!f.messages){_(m,400,{ok:!1,error:"\u8BF7\u6C42\u4F53\u7F3A\u5C11 messages"});return}await o.executeChatPipeline(g,m,f,"chat",f.model)}},{path:"/plugins/dsh-workbuddy2api/dsh/check",handler:async(g,m)=>{let f=r.dshHome||process.env.DSH_HOME||Fe.default.join(zs.default.homedir(),".dsh"),b=Fe.default.join(f,"profiles","desktop","package.json"),k=Fe.default.join(f,"profiles","desktop","cordis.patch.yml"),x=`http://127.0.0.1:${o.actualPort||o.preferredPort||7863}/v1`,S=!1,E=!1,B="";try{if(Ce.default.existsSync(b)&&(S=!!JSON.parse(Ce.default.readFileSync(b,"utf8")).dependencies?.["dsh-workbuddy2api"]),Ce.default.existsSync(k)){let D=Ce.default.readFileSync(k,"utf8");E=D.includes(x),B=D.split(/\r?\n/).slice(0,60).join(`
`)}}catch{}_(m,200,{ok:!0,dshHome:f,installedInProfile:S,baseUrlMatched:E,expectedBaseUrl:x,patchPath:k,patchPreview:B})}},{path:"/plugins/dsh-workbuddy2api/dsh/sync",handler:async(g,m)=>{let f=r.dshHome||process.env.DSH_HOME||Fe.default.join(zs.default.homedir(),".dsh"),b=Fe.default.join(f,"profiles","desktop","cordis.patch.yml"),T=`http://127.0.0.1:${o.actualPort||o.preferredPort||7863}/v1`;try{let x=Ce.default.existsSync(b)?Ce.default.readFileSync(b,"utf8"):"";x.includes("baseURL:")&&(x=x.replace(/(workbuddy:[\s\S]*?baseURL:\s*).*/,`$1${T}`)),Ce.default.mkdirSync(Fe.default.dirname(b),{recursive:!0}),Ce.default.writeFileSync(b,x,"utf8"),_(m,200,{ok:!0,message:`\u5DF2\u540C\u6B65 baseURL -> ${T}`,expectedBaseUrl:T})}catch(x){_(m,500,{ok:!1,error:x.message})}}},{path:"/plugins/dsh-workbuddy2api/stats/reset",handler:async(g,m)=>{a.reset(),_(m,200,{ok:!0,message:"\u7528\u91CF\u8D26\u672C\u5DF2\u91CD\u7F6E"})}},{path:"/plugins/dsh-workbuddy2api/models",handler:async(g,m)=>{if(g.method==="POST"){let f=await H(g),b={};Array.isArray(f.enabledModels)&&(b.enabledModels=f.enabledModels,o.enabledModels=new Set(f.enabledModels)),f.aliases&&typeof f.aliases=="object"&&(b.aliases=f.aliases,o.modelAliases={...we,...f.aliases}),Array.isArray(f.freeModels)&&(b.freeModels=f.freeModels),f.modelRoutes&&typeof f.modelRoutes=="object"&&(b.modelRoutes=f.modelRoutes),typeof f.autoFreeEnabled=="boolean"&&(b.autoFreeEnabled=f.autoFreeEnabled);let k=i?i.update(b):b;_(m,200,{ok:!0,enabledModels:k.enabledModels||Array.from(o.enabledModels),aliases:k.aliases||o.modelAliases,freeModels:k.freeModels||[],modelRoutes:k.modelRoutes||{},autoFreeEnabled:k.autoFreeEnabled!==!1})}else{let f=v();_(m,200,{ok:!0,models:o.getMergedModels(!0),enabledModels:f.enabledModels||Array.from(o.enabledModels),aliases:{...we,...f.aliases||{}},freeModels:f.freeModels||[],modelRoutes:f.modelRoutes||{},autoFreeEnabled:f.autoFreeEnabled!==!1})}}},{path:"/plugins/dsh-workbuddy2api/models/discover",handler:async(g,m)=>{let f=await o.refreshDiscoveredModels();_(m,200,{ok:!0,models:f,discoveredCount:o.discoveredModels?.length||0})}},{path:"/plugins/dsh-workbuddy2api/config",handler:async(g,m)=>{if(!i){_(m,501,{ok:!1,error:"ConfigStore \u672A\u521D\u59CB\u5316"});return}if(g.method==="POST"){let f=await H(g),b=i.update(f);typeof f.proxy=="string"&&(s.proxy=f.proxy),typeof f.maxInFlightCN=="number"&&(t.maxInFlightCN=b.maxInFlightCN),typeof f.maxInFlightGlobal=="number"&&(t.maxInFlightGlobal=b.maxInFlightGlobal),typeof f.queueTimeoutMs=="number"&&(t.queueTimeoutMs=b.queueTimeoutMs),_(m,200,{ok:!0,config:b})}else _(m,200,{ok:!0,config:i.getAll()})}},{path:"/plugins/dsh-workbuddy2api/travel/status",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("uid")||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await it(k),x=await At(k);_(m,200,{ok:!0,uid:b,buddy:T,travel:x})}},{path:"/plugins/dsh-workbuddy2api/travel/depart",handler:async(g,m)=>{let f=await H(g),b=f.uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await St(k,f.locationId||4);_(m,200,T)}},{path:"/plugins/dsh-workbuddy2api/travel/claim",handler:async(g,m)=>{let f=await H(g),b=f.uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await ns(k,f.recordId);y(k.account.uid),_(m,200,T)}},{path:"/plugins/dsh-workbuddy2api/travel/adopt",handler:async(g,m)=>{let b=(await H(g)).uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}if(k.auth?.realm==="global"){_(m,400,{ok:!1,message:"\u4EC5\u56FD\u5185\u7248\u8D26\u53F7\u652F\u6301\u732B\u732B\u7CFB\u7EDF"});return}await as(k);let T=await qe(k);!T.ok&&T.incomplete&&(await It(k,5),T=await qe(k));let x=await it(k);y(k.account.uid),_(m,200,{...T,buddy:x})}},{path:"/plugins/dsh-workbuddy2api/travel/run",handler:async(g,m)=>{let b=(await H(g)).uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await Ke(k);y(k.account.uid);let x=T.results?.actions||[],S=T.status==="ok"?x.map(E=>E.message).filter(Boolean).join("\uFF1B")||"\u732B\u732B\u65C5\u884C\u5DE1\u68C0\u5B8C\u6210":T.detail||T.reason||"\u732B\u732B\u5DE1\u68C0\u8DF3\u8FC7\u6216\u5931\u8D25";_(m,200,{ok:T.status==="ok",summary:S,...T})}},{path:"/plugins/dsh-workbuddy2api/travel/run-all",handler:async(g,m)=>{let f=await t.runAllTravel();y(),_(m,200,{ok:!0,results:f,message:`\u5DF2\u5B8C\u6210 ${f.length} \u4E2A\u56FD\u5185\u7248\u8D26\u53F7\u732B\u732B\u65C5\u884C\u5DE1\u68C0`})}},{path:"/plugins/dsh-workbuddy2api/growth/status",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("uid")||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await Et(k),x=await lt(k),S=T.redemptionStatus||{},E=[{tier:"7d",label:"7\u5929\u8FDE\u767B\u793C",status:S.tier_7d_status||"locked"},{tier:"14d",label:"14\u5929\u8FDE\u767B\u793C",status:S.tier_14d_status||"locked"},{tier:"28d",label:"28\u5929\u8FDE\u767B\u793C",status:S.tier_28d_status||"locked"}];_(m,200,{ok:!0,uid:b,streak:T,tiers:E,chances:x,chancesRemaining:x})}},{path:"/plugins/dsh-workbuddy2api/growth/redeem",handler:async(g,m)=>{let f=await H(g),b=f.uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=f.tier||"7d",x=await cs(k,T);y(k.account.uid),_(m,200,x)}},{path:"/plugins/dsh-workbuddy2api/growth/makeup",handler:async(g,m)=>{let b=(await H(g)).uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await us(k),x={no_cards:"\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u8865\u7B7E\u5361",no_missed_day:"\u6628\u65E5\u5DF2\u6253\u5361\u6216\u65E0\u9700\u8865\u7B7E",skipped_global:"\u56FD\u9645\u7248\u8D26\u53F7\u65E0\u8FDE\u767B\u8865\u7B7E\u4F53\u7CFB"};_(m,200,{...T,message:T.message||x[T.reason]||"\u8865\u7B7E\u68C0\u67E5\u5B8C\u6210"})}},{path:"/plugins/dsh-workbuddy2api/growth/gift",handler:async(g,m)=>{let b=(await H(g)).uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await It(k,5),x=await Me(k),S=await Re(k),E=(x.ok&&x.credit||0)+(S.ok&&S.credit||0);y(k.account.uid),_(m,200,{ok:!!(T.ok||x.ok||S.ok),totalCredits:E,items:[{name:"\u5BF9\u8BDD\u6D3B\u8DC3\u4E0A\u62A5",...T},{name:"\u65B0\u624B\u793C\u5305",...x},{name:"\u6D3B\u52A8\u8865\u507F",...S}],message:`\u6D3B\u8DC3\u4E0E\u793C\u5305\u5DE1\u68C0\u5B8C\u6210\uFF0C\u7D2F\u8BA1\u83B7\u5F97 +${E} \u79EF\u5206`})}},{path:"/plugins/dsh-workbuddy2api/growth/claim-all",handler:async(g,m)=>{let f=await H(g);if(f.all){let x=await t.runAllWelfare();y(),_(m,200,{ok:!0,results:x,message:`\u5DF2\u5B8C\u6210 ${x.length} \u4E2A\u8D26\u53F7\u7684\u5168\u5957\u798F\u5229\u4E0E\u6210\u957F\u4EFB\u52A1`});return}let b=f.uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await Mt(k);y(k.account.uid),_(m,200,{ok:!0,uid:b,result:T,message:T.summary})}},{path:"/plugins/dsh-workbuddy2api/growth/lottery/draw",handler:async(g,m)=>{let b=(await H(g)).uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await ds(k),x=await lt(k);y(k.account.uid),_(m,200,{ok:!0,uid:b,result:T,remainingChances:x})}},{path:"/plugins/dsh-workbuddy2api/tasks/list",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("uid")||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await rt(k);_(m,200,{ok:!0,uid:b,tasks:T})}},{path:"/plugins/dsh-workbuddy2api/tasks/run",handler:async(g,m)=>{let f=await H(g);if(f.all){let x=r.getAll().filter(E=>!E.disabled&&E.auth?.realm!=="global"),S=[];for(let E of x){try{let B=await De(E);S.push({uid:E.account.uid,nickname:E.account.nickname,ok:!0,result:B})}catch(B){S.push({uid:E.account.uid,nickname:E.account.nickname,ok:!1,error:B.message})}await new Promise(B=>setTimeout(B,800))}y(),_(m,200,{ok:!0,results:S});return}let b=f.uid||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await De(k);y(k.account.uid),_(m,200,{ok:!0,uid:b,result:T})}},{path:"/plugins/dsh-workbuddy2api/school/status",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("uid")||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let T=await Rt(k);_(m,200,{ok:!!T?.ok,uid:b,status:T})}},{path:"/plugins/dsh-workbuddy2api/school/run",handler:async(g,m)=>{let f=await H(g),b={lightUp:f.lightUp!==!1,claim:f.claim!==!1,draw:f.draw!==!1};if(f.all){let S=await t.runAllSchool(b);y(),_(m,200,{ok:!0,results:S});return}let k=f.uid||r.activeUid,T=r.get(k);if(!T){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let x=await Bt(T,b);y(T.account.uid),_(m,200,{ok:!!x?.ok,uid:k,result:x})}},{path:"/plugins/dsh-workbuddy2api/tasks/nightcat",handler:async(g,m)=>{if(!Je()){_(m,200,{ok:!1,inWindow:!1,results:[],message:"\u5F53\u524D\u4E0D\u5728\u6DF1\u591C\u732B\u732B\u4EFB\u52A1\u65F6\u95F4\u7A97\u53E3\uFF08\u9700\u5317\u4EAC\u65F6\u95F4 23:00\u201308:00\uFF09"});return}let b=await t.runAllNightCat();y(),_(m,200,{ok:!0,inWindow:!0,results:b,message:`\u5DF2\u5B8C\u6210 ${b.length} \u4E2A\u56FD\u5185\u7248\u8D26\u53F7\u6DF1\u591C\u732B\u732B\u5DE1\u68C0`})}},{path:"/plugins/dsh-workbuddy2api/balance",handler:async(g,m)=>{let b=new URL(g.url,"http://localhost").searchParams.get("uid")||r.activeUid,k=r.get(b);if(!k){_(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}try{let T=await w(k,!0);_(m,200,{ok:!0,uid:b,balance:T})}catch(T){_(m,500,{ok:!1,error:T.message})}}},{path:"/plugins/dsh-workbuddy2api/auth/me",handler:async(g,m)=>{if(!l){_(m,200,{ok:!0,hasPassword:!1,authenticated:!0,user:{username:"admin",role:"admin"}});return}let f=v(),b=l.checkWebAuth(g);_(m,200,{ok:!0,hasPassword:l.hasWebPassword(),authenticated:b.ok,allowRegister:!!f.allowRegister,user:b.ok?b.user:null})}},{path:"/plugins/dsh-workbuddy2api/auth/login",handler:async(g,m)=>{if(!l){_(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}try{let f=await H(g),b=ut(g),{token:k,user:T}=l.authenticate(f.username||"admin",f.password||"",b);m.setHeader("Set-Cookie",`${He.cookieName}=${encodeURIComponent(k)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7*86400}`),_(m,200,{ok:!0,user:T,token:k})}catch(f){_(m,401,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/auth/logout",handler:async(g,m)=>{l?.logout(g),m.setHeader("Set-Cookie",`${He.cookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`),_(m,200,{ok:!0})}},{path:"/plugins/dsh-workbuddy2api/auth/register",handler:async(g,m)=>{if(!l){_(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}if(!v().allowRegister){_(m,403,{ok:!1,error:"\u7BA1\u7406\u5458\u5DF2\u5173\u95ED\u81EA\u52A9\u6CE8\u518C\u529F\u80FD"});return}try{let b=await H(g),k=l.createUser({username:b.username,password:b.password,role:"user"});_(m,200,{ok:!0,user:k})}catch(b){_(m,400,{ok:!1,error:b.message})}}},{path:"/plugins/dsh-workbuddy2api/user/apikey/reset",handler:async(g,m)=>{if(!l){_(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}let f=l.checkWebAuth(g);if(!f.ok||!f.user){_(m,401,{ok:!1,error:"\u8BF7\u5148\u767B\u5F55"});return}if(f.user.role!=="admin"&&f.user.username!=="admin"){_(m,403,{ok:!1,error:"\u6743\u9650\u4E0D\u8DB3\uFF1A\u5206\u4EAB\u8D26\u6237\u6216\u666E\u901A\u7528\u6237\u7684 API Key \u4EC5\u9650\u7BA1\u7406\u5458\u91CD\u7F6E"});return}let b=l.resetUserApiKey(f.user.username);_(m,200,{ok:!0,apiKey:b.apiKey,user:b})}},{path:"/plugins/dsh-workbuddy2api/config/password",handler:async(g,m)=>{if(!l){_(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}let f=await H(g),b=l.setAdminPassword(String(f.password||""));_(m,200,{ok:!0,...b,message:b.hasPassword?"\u63A7\u5236\u53F0\u767B\u5F55\u5BC6\u7801\u5DF2\u66F4\u65B0\u542F\u7528":"\u63A7\u5236\u53F0\u5BC6\u7801\u5DF2\u6E05\u9664\uFF08\u5355\u673A\u514D\u5BC6\u6A21\u5F0F\uFF09"})}},{path:"/plugins/dsh-workbuddy2api/config/ip_whitelist",handler:async(g,m)=>{if(g.method==="GET"){let f=v();_(m,200,{ok:!0,ipWhitelist:f.ipWhitelist,detectedIPs:Ns(),clientIP:ut(g)});return}try{let f=await H(g),{normalized:b}=Os(Array.isArray(f.allowedIPs)?f.allowedIPs:[]),k={enabled:!!f.enabled,allowedIPs:b,allowLocalhost:f.allowLocalhost!==!1},T=i?i.update({ipWhitelist:k}):{ipWhitelist:k};_(m,200,{ok:!0,ipWhitelist:T.ipWhitelist,message:"IP \u767D\u540D\u5355\u89C4\u5219\u5DF2\u4FDD\u5B58\u5E76\u5373\u65F6\u751F\u6548"})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/config/alerts",handler:async(g,m)=>{if(g.method==="GET"){let S=v();_(m,200,{ok:!0,alerts:S.alerts,history:c?.history||[]});return}let f=await H(g),b=Array.isArray(f.webhooks)?f.webhooks.map(S=>String(S).trim()).filter(Boolean):String(f.webhooksText||"").split(/[\r\n,;]+/).map(S=>S.trim()).filter(Boolean),k=Array.isArray(f.events)&&f.events.length>0?f.events:["ban","401","cooling","low_credit"],T={enabled:!!f.enabled,webhooks:b,events:k,minCredit:Math.max(0,Number(f.minCredit??50)||0)},x=i?i.update({alerts:T}):{alerts:T};_(m,200,{ok:!0,alerts:x.alerts,message:"Webhook \u98CE\u63A7\u544A\u8B66\u914D\u7F6E\u5DF2\u4FDD\u5B58"})}},{path:"/plugins/dsh-workbuddy2api/config/alerts/test",handler:async(g,m)=>{if(!c){_(m,501,{ok:!1,error:"AlertManager \u672A\u521D\u59CB\u5316"});return}let f=await c.sendTestAlert();_(m,f.ok?200:400,{...f,history:c.history,message:f.ok?"\u6D4B\u8BD5\u544A\u8B66\u5DF2\u6210\u529F\u63A8\u9001":"\u6D4B\u8BD5\u544A\u8B66\u63A8\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Webhook \u5730\u5740"})}},{path:"/plugins/dsh-workbuddy2api/config/schedule",handler:async(g,m)=>{let f=await H(g),b=i?i.update({schedule:f.schedule,autoCheckin:f.autoCheckin,autoTravel:f.autoTravel,autoTasks:f.autoTasks,autoRefreshToken:f.autoRefreshToken}):f;_(m,200,{ok:!0,config:b,message:"\u81EA\u52A8\u5316\u6392\u7A0B\u8BBE\u7F6E\u5DF2\u4FDD\u5B58"})}},{path:"/plugins/dsh-workbuddy2api/admin/users",handler:async(g,m)=>{if(!l){_(m,200,{ok:!0,users:[],allowRegister:!1});return}let f=v();_(m,200,{ok:!0,users:l.listUsers(),allowRegister:!!f.allowRegister})}},{path:"/plugins/dsh-workbuddy2api/admin/users/create",handler:async(g,m)=>{try{let f=await H(g),b=l.createUser(f);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/toggle",handler:async(g,m)=>{try{let f=await H(g),b=l.toggleUser(f.username,f.disabled);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/role",handler:async(g,m)=>{try{let f=await H(g),b=l.setUserRole(f.username,f.role);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/quota",handler:async(g,m)=>{try{let f=await H(g),b=l.setUserQuota(f.username,f.dailyCreditLimit,f.rpm);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/permissions",handler:async(g,m)=>{try{let f=await H(g),b=l.setUserPermissions(f.username,f);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/reset_password",handler:async(g,m)=>{try{let f=await H(g),b=l.resetUserPassword(f.username,f.password);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/reset_key",handler:async(g,m)=>{try{let f=await H(g),b=l.resetUserApiKey(f.username);_(m,200,{ok:!0,user:b})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/delete",handler:async(g,m)=>{try{let f=await H(g);l.deleteUser(f.username),_(m,200,{ok:!0})}catch(f){_(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/system/allow_register",handler:async(g,m)=>{let f=await H(g),b=i?i.update({allowRegister:!!f.allowRegister}):f;_(m,200,{ok:!0,allowRegister:!!b.allowRegister})}},{path:"/plugins/dsh-workbuddy2api/system/update/check",handler:async(g,m)=>{let f=await Ci();_(m,200,f)}}],L=new Set(["/plugins/dsh-workbuddy2api/auth/me","/plugins/dsh-workbuddy2api/auth/login","/plugins/dsh-workbuddy2api/auth/logout","/plugins/dsh-workbuddy2api/auth/register","/plugins/dsh-workbuddy2api/public/status"]),I=new Set(["/plugins/dsh-workbuddy2api/status","/plugins/dsh-workbuddy2api/usage","/plugins/dsh-workbuddy2api/logs","/plugins/dsh-workbuddy2api/models","/plugins/dsh-workbuddy2api/playground/chat","/plugins/dsh-workbuddy2api/user/apikey/reset"]),R=new Map(A.map(g=>[g.path,g.handler])),M=async(g,m,f)=>{let b=R.get(f);if(!b)return!1;try{if(l&&!L.has(f)){let k=l.checkWebAuth(g);if(g._wbSessionUser=k.user,!k.ok)return _(m,401,{ok:!1,authRequired:!0,error:"\u8BF7\u5148\u767B\u5F55\u63A7\u5236\u53F0"}),!0;if(k.user?.role!=="admin"&&!I.has(f))return _(m,403,{ok:!1,error:"\u4EC5\u7BA1\u7406\u5458\u53EF\u6267\u884C\u6B64\u64CD\u4F5C"}),!0}await b(g,m)}catch(k){m.headersSent||_(m,500,{ok:!1,error:k.message})}return!0};return o&&(o.setPluginRouterHandler(M),o.setPortalHandler(async(g,m)=>(m.headersSent||m.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),m.end(On({port:o.actualPort||o.preferredPort,version:te})),!0)),o.setDashboardHandler(async(g,m)=>(m.headersSent||m.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),m.end(Gt({port:o.actualPort||o.preferredPort})),!0))),n?.effect&&n.effect(()=>{let g=[];if(n.webServer&&typeof n.webServer.register=="function")for(let m of A)try{let f=n.webServer.register({kind:"exact",path:m.path,handler:m.handler});f&&g.push(f)}catch{}return()=>{for(let m of g)try{m()}catch{}}},"dsh-workbuddy2api web routes"),{routes:A,handlePluginRoute:M}}function Fn(n={}){let e=n.rawConfig||{},t=n.dshHome?{dshHome:n.dshHome}:void 0,s=new _t(e,t),a=s.getAll(),o=n.dshHome||s.dshHome,i=new Tt({dshHome:o,authDir:n.authDir??a.authDir,skipDiscovery:!!n.skipDiscovery}),l=new jt({configStore:s}),c=new He({configStore:s,dshHome:o}),r=new Ot({configStore:s,dshHome:o,proxy:n.proxy??a.proxy,onTokenRefresh:R=>i.upsert(R)}),d=new Pt(i,{client:r,configStore:s,alertManager:l,dshHome:o,maxInFlightCN:a.maxInFlightCN,maxInFlightGlobal:a.maxInFlightGlobal,queueTimeoutMs:a.queueTimeoutMs}),u=new Nt({dshHome:o}),p=n.port??a.gatewayPort,h=new Wt(d,r,u,{configStore:s,userManager:c,alertManager:l,port:p,apiKey:a.apiKey,aliases:a.aliases,enabledModels:a.enabledModels}),w=Un(n.ctx||null,{scheduler:d,client:r,ledger:u,loopback:h,configStore:s,userManager:c,alertManager:l}),y=null,v=null,C=!1,A=n.logger||console;async function L(){if(C)return h.actualPort||p;C=!0;let R=await h.start();return h.refreshDiscoveredModels().catch(()=>{}),d.startAutoRoutines(),!n.skipInitialWelfare&&!n.skipDiscovery&&(v=setTimeout(()=>{d.syncAllCredits().catch(()=>{})},300),v.unref&&v.unref()),a.autoCheckin!==!1&&!n.skipInitialWelfare&&(y=setTimeout(async()=>{try{A?.info?.("[workbuddy2api] \u542F\u52A8\u6BCF\u65E5\u5168\u6C60\u798F\u5229\u4E0E\u6D3B\u52A8\u8865\u507F\u515C\u5E95\u5DE1\u68C0...");let M=await d.runDailyWelfareCatchup();if(M?.skipped)A?.info?.(`[workbuddy2api] \u4ECA\u65E5 (${M.date}) \u5DF2\u5B8C\u6210\u5168\u6C60\u798F\u5229\u4E0E\u8865\u507F\u5DE1\u68C0`);else if(Array.isArray(M)){let g=M.reduce((m,f)=>m+Number(f.totalCreditsGained||0),0);A?.info?.(`[workbuddy2api] \u5168\u6C60\u798F\u5229\u4E0E\u8865\u507F\u5DE1\u68C0\u5B8C\u6210: ${M.length} \u4E2A\u8D26\u53F7\uFF0C\u7D2F\u8BA1\u83B7\u5F97 +${g} \u79EF\u5206`)}}catch(M){A?.warn?.(`[workbuddy2api] \u542F\u52A8\u81EA\u52A8\u5316\u4F8B\u884C\u4EFB\u52A1\u8B66\u544A: ${M.message}`)}},2500),y.unref&&y.unref()),R}function I(){v&&(clearTimeout(v),v=null),y&&(clearTimeout(y),y=null),d.stopAutoRoutines(),h.stop(),C=!1}return{dshHome:o,configStore:s,store:i,alertManager:l,userManager:c,client:r,scheduler:d,ledger:u,loopback:h,routesInfo:w,start:L,stop:I}}var Ks=$(require("node:http")),Wn=$(require("node:fs")),jn=$(require("node:path"));function Ii(n,e={}){let t=`http://127.0.0.1:${n}`;return`<script>
(function() {
  if (typeof acquireVsCodeApi !== 'function') return;
  const vscode = acquireVsCodeApi();
  window.__WB2A_VSCODE__ = vscode;
  window.__WB2A_API_ORIGIN__ = ${JSON.stringify(t)};
  window.__WB2A_EXT_STATE__ = ${JSON.stringify(e)};

  const pendingFetch = new Map();
  const pendingDialog = new Map();
  let nextSeq = 1;
  const origFetch = window.fetch ? window.fetch.bind(window) : null;

  function b64ToBytes(b64) {
    const bin = atob(b64 || '');
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  window.addEventListener('message', (event) => {
    const msg = event.data;
    if (!msg || typeof msg.type !== 'string') return;

    if (msg.type === 'wb2a:dialog-res') {
      const p = pendingDialog.get(msg.reqId);
      if (p) {
        pendingDialog.delete(msg.reqId);
        p.resolve(msg.value);
      }
      return;
    }

    if (msg.type === 'wb2a:ext-update') {
      window.__WB2A_EXT_STATE__ = msg.state || {};
      window.dispatchEvent(new CustomEvent('wb2a:ext-state', { detail: msg.state || {} }));
      return;
    }

    const entry = pendingFetch.get(msg.reqId);
    if (!entry) return;

    if (msg.type === 'wb2a:fetch-start') {
      let streamCtrl = null;
      const stream = new ReadableStream({
        start(c) { streamCtrl = c; }
      });
      entry.ctrl = streamCtrl;
      const headers = new Headers(msg.headers || {});
      entry.resolve(new Response(stream, { status: msg.status || 200, statusText: msg.statusText || '', headers }));
    } else if (msg.type === 'wb2a:fetch-chunk') {
      if (entry.ctrl && msg.b64) {
        try { entry.ctrl.enqueue(b64ToBytes(msg.b64)); } catch (_) {}
      }
    } else if (msg.type === 'wb2a:fetch-end') {
      if (entry.ctrl) {
        try { entry.ctrl.close(); } catch (_) {}
      }
      pendingFetch.delete(msg.reqId);
    } else if (msg.type === 'wb2a:fetch-err') {
      const err = new Error(msg.error || 'Webview bridge fetch error');
      if (!entry.started) entry.reject(err);
      else if (entry.ctrl) try { entry.ctrl.error(err); } catch (_) {}
      pendingFetch.delete(msg.reqId);
    }
  });

  window.fetch = function(input, init = {}) {
    const rawUrl = typeof input === 'string' ? input : (input && input.url ? input.url : '');
    let targetPath = '';
    if (rawUrl.startsWith('/')) {
      targetPath = rawUrl;
    } else if (rawUrl.startsWith(window.__WB2A_API_ORIGIN__)) {
      targetPath = rawUrl.slice(window.__WB2A_API_ORIGIN__.length) || '/';
    } else if (!rawUrl.includes('://')) {
      targetPath = '/' + rawUrl;
    }

    if (!targetPath) {
      return origFetch ? origFetch(input, init) : Promise.reject(new Error('Unsupported fetch URL'));
    }

    const reqId = 'r_' + (nextSeq++);
    const method = (init.method || (input && input.method) || 'GET').toUpperCase();
    const hdrObj = {};
    try {
      const h = new Headers(init.headers || (input && input.headers) || {});
      h.forEach((v, k) => { hdrObj[k] = v; });
    } catch (_) {}

    let bodyStr = '';
    if (typeof init.body === 'string') bodyStr = init.body;
    else if (init.body != null) bodyStr = String(init.body);

    return new Promise((resolve, reject) => {
      const entry = {
        started: false,
        ctrl: null,
        resolve: (res) => { entry.started = true; resolve(res); },
        reject
      };
      pendingFetch.set(reqId, entry);
      vscode.postMessage({
        type: 'wb2a:fetch',
        reqId,
        path: targetPath,
        method,
        headers: hdrObj,
        body: bodyStr
      });
    });
  };

  function askDialog(type, payload) {
    const reqId = 'd_' + (nextSeq++);
    return new Promise((resolve) => {
      pendingDialog.set(reqId, { resolve });
      vscode.postMessage({ type, reqId, ...payload });
    });
  }

  window.__wb2aOpenExternal = (url) => vscode.postMessage({ type: 'wb2a:openExternal', url });
  window.__wb2aCopyText = (text, label) => vscode.postMessage({ type: 'wb2a:copyText', text, label });
  window.__wb2aExportZip = () => vscode.postMessage({ type: 'wb2a:exportZip' });
  window.__wb2aConfirm = (message) => askDialog('wb2a:confirm', { message });
  window.__wb2aPrompt = (message, defaultValue) => askDialog('wb2a:prompt', { message, defaultValue });
  window.__wb2aCommand = (command, args) => vscode.postMessage({ type: 'wb2a:command', command, args });
})();
</script>`}function Js(n,e,t={}){let s=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src http://127.0.0.1:* http://localhost:*; img-src * data: blob:;">`,a=Ii(e,t),o=n;return o.includes("</head>")?o=o.replace("</head>",`${s}
${a}
</head>`):o=`${s}
${a}
${o}`,o}function Ei(n,e,t={},s=null){return new Promise((a,o)=>{let i={...t.headers||{}};s&&s.size>0&&!i.cookie&&!i.Cookie&&(i.Cookie=[...s.entries()].map(([c,r])=>`${c}=${r}`).join("; "));let l=Ks.default.request({host:"127.0.0.1",port:n,path:e,method:t.method||"GET",headers:i},c=>{if(s&&Array.isArray(c.headers["set-cookie"]))for(let d of c.headers["set-cookie"]){let u=String(d).split(";")[0],p=u.indexOf("=");if(p>0){let h=u.slice(0,p).trim(),w=u.slice(p+1).trim();w?s.set(h,w):s.delete(h)}}let r=[];c.on("data",d=>r.push(d)),c.on("end",()=>a({status:c.statusCode||200,headers:c.headers,body:Buffer.concat(r)})),c.on("error",o)});l.setTimeout(3e4,()=>l.destroy(new Error("Request timeout"))),l.on("error",o),t.body&&l.write(t.body),l.end()})}function Vs(n,e,t,s=[]){let a=new Map,o=n.onDidReceiveMessage(async i=>{if(!i||typeof i.type!="string")return;let l=t();if(i.type==="wb2a:fetch"){let c={...i.headers||{}};a.size>0&&!c.cookie&&!c.Cookie&&(c.Cookie=[...a.entries()].map(([d,u])=>`${d}=${u}`).join("; "));let r=Ks.default.request({host:"127.0.0.1",port:l,path:i.path||"/",method:i.method||"GET",headers:c},d=>{if(Array.isArray(d.headers["set-cookie"]))for(let p of d.headers["set-cookie"]){let h=String(p).split(";")[0],w=h.indexOf("=");if(w>0){let y=h.slice(0,w).trim(),v=h.slice(w+1).trim();v?a.set(y,v):a.delete(y)}}let u={};for(let[p,h]of Object.entries(d.headers))typeof h=="string"?u[p]=h:Array.isArray(h)&&(u[p]=h.join(", "));n.postMessage({type:"wb2a:fetch-start",reqId:i.reqId,status:d.statusCode||200,statusText:d.statusMessage||"",headers:u}),d.on("data",p=>{n.postMessage({type:"wb2a:fetch-chunk",reqId:i.reqId,b64:Buffer.from(p).toString("base64")})}),d.on("end",()=>{n.postMessage({type:"wb2a:fetch-end",reqId:i.reqId})}),d.on("error",p=>{n.postMessage({type:"wb2a:fetch-err",reqId:i.reqId,error:p.message})})});r.setTimeout(18e4,()=>r.destroy(new Error("Gateway request timeout"))),r.on("error",d=>{n.postMessage({type:"wb2a:fetch-err",reqId:i.reqId,error:d.message})}),i.body&&r.write(i.body),r.end();return}if(i.type==="wb2a:openExternal"&&i.url){e.env.openExternal(e.Uri.parse(String(i.url)));return}if(i.type==="wb2a:copyText"&&i.text!==void 0){await e.env.clipboard.writeText(String(i.text)),e.window.showInformationMessage(`\u5DF2\u590D\u5236 ${i.label||"\u5185\u5BB9"}`);return}if(i.type==="wb2a:confirm"){let c=await e.window.showWarningMessage(String(i.message||"\u786E\u8BA4\u7EE7\u7EED\u64CD\u4F5C\u5417\uFF1F"),{modal:!0},"\u786E\u5B9A");n.postMessage({type:"wb2a:dialog-res",reqId:i.reqId,value:c==="\u786E\u5B9A"});return}if(i.type==="wb2a:prompt"){let c=await e.window.showInputBox({prompt:String(i.message||""),value:i.defaultValue!==void 0?String(i.defaultValue):""});n.postMessage({type:"wb2a:dialog-res",reqId:i.reqId,value:c===void 0?null:c});return}if(i.type==="wb2a:exportZip"){try{let c=await Ei(l,"/plugins/dsh-workbuddy2api/accounts/export.zip",{method:"GET"},a);if(c.status>=400){e.window.showErrorMessage("\u5BFC\u51FA\u8D26\u53F7\u5907\u4EFD\u5931\u8D25: HTTP "+c.status);return}let r=new Date().toISOString().slice(0,10),d=await e.window.showSaveDialog({defaultUri:e.Uri.file(jn.default.join(process.env.USERPROFILE||process.env.HOME||process.cwd(),`workbuddy2api-backup-${r}.zip`)),filters:{"ZIP Archive":["zip"]}});d?.fsPath&&(Wn.default.writeFileSync(d.fsPath,c.body),e.window.showInformationMessage(`\u5DF2\u5BFC\u51FA\u8D26\u53F7\u5907\u4EFD\u81F3: ${d.fsPath}`))}catch(c){e.window.showErrorMessage(`\u5BFC\u51FA\u5907\u4EFD\u5931\u8D25: ${c.message}`)}return}i.type==="wb2a:command"&&typeof i.command=="string"&&i.command.startsWith("workbuddy2api.")&&e.commands.executeCommand(i.command,...Array.isArray(i.args)?i.args:[])});return s.push(o),o}function Gn(n={}){let e=n.port||7863,t=n.mode||"embedded",s=n.version||"1.3.8";return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WorkBuddy 2API</title>
  <style>
    :root {
      --bg: var(--vscode-sideBar-background, #f4f7fb);
      --card: var(--vscode-editorWidget-background, var(--vscode-sideBarSectionHeader-background, #ffffff));
      --soft: var(--vscode-editor-inactiveSelectionBackground, rgba(148, 163, 184, 0.08));
      --border: var(--vscode-widget-border, var(--vscode-sideBar-border, #dbe5f1));
      --blue: var(--vscode-textLink-foreground, #2563eb);
      --green: #059669;
      --amber: #d97706;
      --red: #dc2626;
      --text: var(--vscode-sideBar-foreground, var(--vscode-foreground, #0f172a));
      --dim: var(--vscode-descriptionForeground, #64748b);
      --input-bg: var(--vscode-input-background, #ffffff);
      --input-border: var(--vscode-input-border, #cbd5e1);
      --input-fg: var(--vscode-input-foreground, var(--text));
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; padding: 10px;
      font-family: var(--vscode-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif);
      background: var(--bg); color: var(--text); font-size: 12px;
    }
    .card {
      background: var(--card); border: 1px solid var(--border); border-radius: 10px;
      padding: 10px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(15, 35, 75, 0.04);
    }
    .row-between { display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap; }
    .tag {
      display: inline-block; padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 600;
      background: #eff6ff; color: var(--blue); border: 1px solid #bfdbfe;
    }
    .tag-ok { background: #ecfdf5; color: var(--green); border-color: #a7f3d0; }
    .tag-warn { background: #fffbeb; color: var(--amber); border-color: #fde68a; }
    .tag-err { background: #fef2f2; color: var(--red); border-color: #fecaca; }
    .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 8px; }
    .kpi-box { background: var(--soft); border: 1px solid var(--border); border-radius: 8px; padding: 7px 6px; text-align: center; }
    .kpi-val { font-size: 15px; font-weight: 700; color: var(--blue); }
    .kpi-lbl { font-size: 10px; color: var(--dim); margin-top: 2px; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      border: 1px solid #bfdbfe; background: #eff6ff; color: var(--blue);
      border-radius: 7px; padding: 6px 8px; font-size: 11px; font-weight: 600; cursor: pointer;
      transition: all 0.15s ease;
    }
    .btn:hover { background: #dbeafe; }
    .btn-primary { background: var(--blue); color: #ffffff; border-color: var(--blue); }
    .btn-primary:hover { background: #1d4ed8; }
    .btn-green { background: #ecfdf5; border-color: #a7f3d0; color: var(--green); }
    .btn-amber { background: #fffbeb; border-color: #fde68a; color: var(--amber); }
    .btn-sm { padding: 4px 7px; font-size: 10.5px; }
    .btn-block { width: 100%; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    input, select, textarea {
      width: 100%; padding: 6px 8px; border-radius: 7px; border: 1px solid var(--input-border);
      font-size: 11px; color: var(--input-fg); background: var(--input-bg); font-family: inherit;
    }
    .msg-box {
      font-size: 11px; padding: 7px 9px; border-radius: 8px; background: #eff6ff;
      border: 1px solid #bfdbfe; color: #1e3a8a; line-height: 1.5; margin-bottom: 10px;
    }
    .hidden { display: none !important; }
    .acc-item {
      display: flex; justify-content: space-between; align-items: center; gap: 6px;
      padding: 6px 0; border-bottom: 1px solid var(--border); font-size: 11px;
    }
    .acc-item:last-child { border-bottom: none; }
    .endpoint-item {
      background: var(--soft);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 6px 8px;
      transition: all 0.2s;
    }
    .endpoint-item:hover {
      border-color: #93c5fd;
    }
    .endpoint-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      font-size: 10.5px;
    }
    .endpoint-name {
      font-weight: 600;
      color: var(--text);
    }
    .endpoint-badge {
      font-size: 9.5px;
      color: var(--dim);
      background: var(--card);
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid var(--border);
    }
    .endpoint-body {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 4px 6px;
    }
    .endpoint-body code {
      font-family: var(--vscode-editor-font-family, Consolas, monospace);
      font-size: 10.5px;
      color: var(--blue);
      word-break: break-all;
      user-select: all;
    }
    .btn-copy {
      padding: 3px 7px;
      font-size: 10px;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .sidebar-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 4px 10px;
      font-size: 10px;
      color: var(--dim);
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="row-between">
      <strong style="color:#1e3a8a;font-size:13px">\u26A1 WorkBuddy 2API</strong>
      <span id="gwBadge" class="tag tag-ok">${t==="attached"?"\u5916\u90E8\u63A5\u7BA1":"\u5185\u7F6E\u8FD0\u884C"} :${e}</span>
    </div>
    <div class="row-between" style="margin-top:4px;font-size:10px;color:var(--dim)">
      <span>\u7248\u672C v${s}</span>
      <a href="#" style="color:var(--blue);text-decoration:none" onclick="loadData(true);return false;">\u21BB \u5237\u65B0\u79EF\u5206</a>
    </div>
    <div class="kpi-grid">
      <div class="kpi-box"><div class="kpi-val" id="kpiTotal">-</div><div class="kpi-lbl">\u5168\u6C60\u5269\u4F59\u79EF\u5206</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpiCn" style="color:var(--green)">-</div><div class="kpi-lbl">CN \u5065\u5EB7</div></div>
      <div class="kpi-box"><div class="kpi-val" id="kpiGlobal">-</div><div class="kpi-lbl">Global \u5065\u5EB7</div></div>
    </div>
    <div class="grid-2" style="margin-top:8px">
      <button class="btn btn-primary" onclick="runCmd('workbuddy2api.openConsole')">\u{1F5A5}\uFE0F \u5B8C\u6574\u63A7\u5236\u53F0</button>
      <button class="btn" onclick="runCmd('workbuddy2api.openBrowser')">\u{1F310} \u6D4F\u89C8\u5668\u6253\u5F00</button>
    </div>
  </div>

  <div id="feedbackBox" class="msg-box hidden"></div>

  <div class="card">
    <div class="row-between" style="margin-bottom:6px">
      <strong style="font-size:12px">\u4F18\u5148\u8C03\u5EA6\u8D26\u53F7 &amp; \u6388\u6743</strong>
      <span id="poolTotalCnt" style="font-size:10px;color:var(--dim)">0 \u8D26\u53F7</span>
    </div>
    <select id="activeSel" onchange="switchActive(this.value)" style="margin-bottom:6px"></select>
    <div class="grid-2">
      <button class="btn btn-green btn-sm" onclick="startOAuth('cn')">+ \u56FD\u5185\u7248 OAuth</button>
      <button class="btn btn-sm" onclick="startOAuth('global')">+ \u56FD\u9645\u7248 OAuth</button>
    </div>
    <details style="margin-top:8px">
      <summary style="cursor:pointer;font-size:11px;color:var(--dim)">+ \u7C98\u8D34 Token \u5FEB\u901F\u5165\u6C60</summary>
      <div style="margin-top:6px;display:flex;flex-direction:column;gap:5px">
        <select id="sbAddRealm"><option value="global">\u56FD\u9645\u7248 (Global / workbuddy.ai)</option><option value="cn">\u56FD\u5185\u7248 (CN / codebuddy.cn)</option></select>
        <input id="sbAddNick" placeholder="\u5907\u6CE8\u6635\u79F0 (\u53EF\u9009)" />
        <textarea id="sbAddTok" rows="2" placeholder="\u7C98\u8D34 Refresh Token \u6216 Access Token"></textarea>
        <button class="btn btn-primary btn-sm" onclick="quickAddToken()">\u9A8C\u8BC1\u5E76\u5165\u6C60</button>
      </div>
    </details>
    <div id="oauthStatusBanner" class="hidden" style="margin-top:6px;font-size:11px;color:var(--amber)">\u7B49\u5F85\u7F51\u9875\u5B8C\u6210\u6388\u6743...</div>
  </div>

  <div class="card">
    <div style="font-weight:600;font-size:12px;margin-bottom:6px">\u65E5\u5E38\u81EA\u52A8\u5316\u64CD\u4F5C</div>
    <div class="grid-2">
      <button class="btn btn-amber btn-sm" onclick="runAction('/checkin',{all:true},'\u5168\u6C60\u6BCF\u65E5\u7B7E\u5230')">\u{1F4C5} \u5168\u6C60\u7B7E\u5230</button>
      <button class="btn btn-green btn-sm" onclick="runAction('/growth/claim-all',{all:true},'\u5168\u53F7\u5403\u6EE1\u798F\u5229')">\u{1F381} \u5403\u6EE1\u798F\u5229</button>
      <button class="btn btn-sm" onclick="runAction('/travel/run-all',{},'\u5168\u6C60\u732B\u732B\u5DE1\u68C0')">\u{1F431} \u732B\u732B\u5DE1\u68C0</button>
      <button class="btn btn-sm" onclick="runAction('/school/run',{all:true},'\u5F00\u5B66\u5B63\u62BD\u5956')">\u{1F3EB} \u5F00\u5B66\u5B63\u62BD\u5956</button>
      <button class="btn btn-sm" onclick="runAction('/tasks/run',{all:true},'\u6210\u957F\u4EFB\u52A1\u6536\u5272')">\u26A1 \u6210\u957F\u4EFB\u52A1</button>
      <button class="btn btn-sm" onclick="runAction('/accounts/clear-all-cooldowns',{},'\u6E05\u9664\u51B7\u5374')">\u{1F513} \u6E05\u9664\u7194\u65AD</button>
    </div>
  </div>

  <div class="card">
    <div style="font-weight:600;font-size:12px;margin-bottom:6px">\u8D26\u53F7\u660E\u7EC6</div>
    <div id="miniAccountsList" style="max-height:180px;overflow-y:auto">\u52A0\u8F7D\u4E2D...</div>
  </div>

  <div class="card" style="margin-bottom:8px">
    <div class="row-between" style="margin-bottom:8px">
      <strong style="font-size:12px;color:var(--text);display:flex;align-items:center;gap:5px">
        <span>\u{1F50C}</span> \u672C\u673A\u5BA2\u6237\u7AEF\u4E0E IDE \u4E00\u952E\u63A5\u5165
      </strong>
      <span class="tag tag-ok">:${e}</span>
    </div>

    <!-- OpenAI Chat -->
    <div class="endpoint-item">
      <div class="endpoint-header">
        <span class="endpoint-name">OpenAI Chat / Codex</span>
        <span class="endpoint-badge">Cline \xB7 Roo \xB7 Cursor</span>
      </div>
      <div class="endpoint-body">
        <code>http://127.0.0.1:${e}/v1</code>
        <button class="btn btn-sm btn-copy" onclick="copyCfg('openai', this)" title="\u590D\u5236 Base URL">\u{1F4CB} \u590D\u5236</button>
      </div>
    </div>

    <!-- Claude Code -->
    <div class="endpoint-item" style="margin-top:6px">
      <div class="endpoint-header">
        <span class="endpoint-name">Claude Code CLI</span>
        <span class="endpoint-badge">count_tokens \u4F18\u5316</span>
      </div>
      <div class="endpoint-body">
        <code>http://127.0.0.1:${e}</code>
        <button class="btn btn-sm btn-copy" onclick="copyCfg('claude', this)" title="\u590D\u5236\u73AF\u5883\u53D8\u91CF\u914D\u7F6E\u547D\u4EE4">\u{1F4CB} \u590D\u5236\u547D\u4EE4</button>
      </div>
    </div>

    <!-- Codex Responses -->
    <div class="endpoint-item" style="margin-top:6px">
      <div class="endpoint-header">
        <span class="endpoint-name">Codex Responses API</span>
        <span class="endpoint-badge">/v1/responses</span>
      </div>
      <div class="endpoint-body">
        <code>http://127.0.0.1:${e}/v1/responses</code>
        <button class="btn btn-sm btn-copy" onclick="copyCfg('codex', this)" title="\u590D\u5236 Responses URL">\u{1F4CB} \u590D\u5236</button>
      </div>
    </div>
  </div>

  <div class="sidebar-footer">
    <span>\u{1F916} WorkBuddy 2API \xB7 \u9AD8\u5E76\u53D1\u8C03\u5EA6\u7F51\u5173</span>
    <a href="#" style="color:var(--blue);text-decoration:none" onclick="runCmd('workbuddy2api.restartGateway');return false;">\u21BB \u91CD\u542F\u7F51\u5173</a>
  </div>

  <script>
    const PORT = ${e};
    const API = 'http://127.0.0.1:' + PORT + '/plugins/dsh-workbuddy2api';
    let pollTimer = null;

    function esc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function showMsg(txt) {
      const el = document.getElementById('feedbackBox');
      el.textContent = txt;
      el.classList.remove('hidden');
    }

    function runCmd(cmd) {
      if (typeof window.__wb2aCommand === 'function') window.__wb2aCommand(cmd);
    }

    async function apiCall(path, opts = {}) {
      const r = await fetch(API + path, opts);
      return r.json().catch(() => ({}));
    }

    async function loadData(force = false) {
      try {
        const d = await apiCall('/status' + (force ? '?refresh=1' : ''));
        if (!d.ok) return;
        const s = d.summary || {};
        document.getElementById('kpiTotal').textContent = Number(s.all?.remain || 0).toLocaleString();
        document.getElementById('kpiCn').textContent = (s.cn?.healthyCount || 0) + '/' + (s.cn?.count || 0);
        document.getElementById('kpiGlobal').textContent = (s.global?.healthyCount || 0) + '/' + (s.global?.count || 0);

        const accs = d.accounts || [];
        document.getElementById('poolTotalCnt').textContent = accs.length + ' \u8D26\u53F7';
        const sel = document.getElementById('activeSel');
        sel.innerHTML = accs.map(a =>
          '<option value="' + esc(a.uid) + '"' + (a.uid === d.activeUid ? ' selected' : '') + '>[' + esc((a.realm||'cn').toUpperCase()) + '] ' + esc(a.nickname || a.uid) + ' (' + Number(a.balance?.remain || 0).toLocaleString() + ' \u5206)</option>'
        ).join('') || '<option value="">\u6682\u65E0\u8D26\u53F7\uFF0C\u8BF7\u5148\u6388\u6743\u6216\u7C98\u8D34\u5BFC\u5165</option>';

        document.getElementById('miniAccountsList').innerHTML = accs.map(a => {
          const st = a.manualDisabled ? '\u624B\u52A8\u505C\u7528' : a.disabled ? '\u7981\u7528' : a.coolingDown ? '\u51B7\u5374' : '\u6B63\u5E38';
          const cls = a.manualDisabled || a.disabled ? 'tag-err' : a.coolingDown ? 'tag-warn' : 'tag-ok';
          return '<div class="acc-item">' +
            '<div><strong>' + esc(a.nickname || a.uid) + '</strong> <span style="color:var(--dim)">(' + esc(a.realm) + ')</span></div>' +
            '<div style="display:flex;gap:4px;align-items:center"><strong style="color:var(--blue)">' + Number(a.balance?.remain || 0).toLocaleString() + '</strong><span class="tag ' + cls + '">' + st + '</span></div>' +
          '</div>';
        }).join('') || '<div style="color:var(--dim);font-size:11px">\u6682\u65E0\u8D26\u53F7</div>';
      } catch (err) {
        const b = document.getElementById('gwBadge');
        b.textContent = '\u8FDE\u63A5\u4E2D...';
        b.className = 'tag tag-warn';
      }
    }

    async function switchActive(uid) {
      if (!uid) return;
      await apiCall('/accounts/switch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid }) });
      showMsg('\u5DF2\u5207\u6362\u5F53\u524D\u4F18\u5148\u8D26\u53F7');
      loadData(false);
    }

    async function quickAddToken() {
      const token = document.getElementById('sbAddTok').value.trim();
      const nickname = document.getElementById('sbAddNick').value.trim();
      const realm = document.getElementById('sbAddRealm').value;
      if (!token) return showMsg('\u8BF7\u5148\u7C98\u8D34 Access \u6216 Refresh Token');
      showMsg('\u6B63\u5728\u9A8C\u8BC1 Token \u8FDE\u901A\u6027...');
      const res = await apiCall('/accounts/add', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, realm, nickname }) });
      if (!res.ok) return showMsg('\u6DFB\u52A0\u5931\u8D25: ' + (res.error || '\u672A\u77E5\u9519\u8BEF'));
      document.getElementById('sbAddTok').value = '';
      document.getElementById('sbAddNick').value = '';
      showMsg('\u2705 \u5DF2\u6DFB\u52A0\u8D26\u53F7: ' + (res.account?.account?.nickname || '\u65B0\u8D26\u53F7'));
      loadData(true);
    }

    async function startOAuth(realm) {
      showMsg('\u6B63\u5728\u83B7\u53D6 ' + (realm === 'global' ? '\u56FD\u9645\u7248 WorkBuddy' : '\u56FD\u5185\u7248 CodeBuddy') + ' \u6388\u6743\u94FE\u63A5...');
      const res = await apiCall('/oauth/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ realm }) });
      if (!res.ok) return showMsg('OAuth \u53D1\u8D77\u5931\u8D25: ' + (res.error || '\u672A\u77E5\u9519\u8BEF'));
      if (typeof window.__wb2aOpenExternal === 'function') window.__wb2aOpenExternal(res.url);
      const banner = document.getElementById('oauthStatusBanner');
      banner.classList.remove('hidden');
      banner.textContent = '\u5DF2\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u6388\u6743\u9875\uFF0C\u7B49\u5F85\u5B8C\u6210\u767B\u5F55...';
      if (pollTimer) clearInterval(pollTimer);
      pollTimer = setInterval(async () => {
        const p = await apiCall('/oauth/poll', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ realm, state: res.state }) });
        if (p.success) {
          clearInterval(pollTimer); pollTimer = null;
          banner.classList.add('hidden');
          showMsg('\u2705 OAuth \u767B\u5F55\u6210\u529F: ' + (p.account?.account?.nickname || '\u65B0\u8D26\u53F7'));
          loadData(true);
        }
      }, 2000);
    }

    async function runAction(path, body, title) {
      showMsg('\u6B63\u5728\u6267\u884C ' + title + ' ...');
      const res = await apiCall(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const msg = res.message || (res.results ? (title + '\u5B8C\u6210\uFF0C\u5171\u5904\u7406 ' + res.results.length + ' \u4E2A\u8D26\u53F7') : (title + '\u5DF2\u5B8C\u6210'));
      showMsg('\u2705 ' + msg);
      loadData(true);
    }

    async function copyCfg(kind, btnEl) {
      let text = '';
      let label = '';
      if (kind === 'openai') {
        text = 'http://127.0.0.1:' + PORT + '/v1';
        label = 'OpenAI Base URL';
      } else if (kind === 'claude') {
        text = '$env:ANTHROPIC_BASE_URL="http://127.0.0.1:' + PORT + '" ; $env:ANTHROPIC_API_KEY="sk-local"';
        label = 'Claude Code \u73AF\u5883\u53D8\u91CF';
      } else if (kind === 'codex') {
        text = 'http://127.0.0.1:' + PORT + '/v1/responses';
        label = 'Codex Responses URL';
      }
      if (typeof window.__wb2aCopyText === 'function') {
        window.__wb2aCopyText(text, label);
      } else {
        let copied = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try { await navigator.clipboard.writeText(text); copied = true; } catch (_) {}
        }
        if (!copied) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          try { ta.select(); document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);
        }
      }
      if (btnEl) {
        const orig = btnEl.innerHTML;
        btnEl.innerHTML = '\u2713 \u5DF2\u590D\u5236';
        btnEl.style.color = 'var(--green)';
        btnEl.style.borderColor = '#a7f3d0';
        setTimeout(() => {
          btnEl.innerHTML = orig;
          btnEl.style.color = '';
          btnEl.style.borderColor = '';
        }, 1800);
      }
    }

    window.addEventListener('wb2a:ext-state', (e) => {
      const st = e.detail || {};
      const b = document.getElementById('gwBadge');
      if (st.port) {
        b.textContent = (st.mode === 'attached' ? '\u5916\u90E8\u63A5\u7BA1' : '\u5185\u7F6E\u8FD0\u884C') + ' :' + st.port;
        b.className = 'tag tag-ok';
      }
      loadData(false);
    });

    loadData(false);
    setInterval(() => loadData(false), 25000);
  </script>
</body>
</html>`}function Mi(n){return new Promise(e=>{let t=Kt.default.get({host:"127.0.0.1",port:n,path:"/health",timeout:1500},s=>{let a=[];s.on("data",o=>a.push(o)),s.on("end",()=>{try{let o=JSON.parse(Buffer.concat(a).toString("utf8"));e(o&&o.service==="dsh-workbuddy2api"?o:null)}catch{e(null)}})});t.on("error",()=>e(null)),t.on("timeout",()=>{t.destroy(),e(null)})})}function Ri(n){return new Promise(e=>{let t=Kt.default.get({host:"127.0.0.1",port:n,path:"/plugins/dsh-workbuddy2api/public/status",timeout:2500},s=>{let a=[];s.on("data",o=>a.push(o)),s.on("end",()=>{try{e(JSON.parse(Buffer.concat(a).toString("utf8")))}catch{e(null)}})});t.on("error",()=>e(null)),t.on("timeout",()=>{t.destroy(),e(null)})})}var qt=null;async function Bi(n){let e=F.window.createOutputChannel("WorkBuddy 2API");n.subscriptions.push(e);let t=null,s="stopped",a=7863,o=null,i=null,l=null,c=F.window.createStatusBarItem(F.StatusBarAlignment.Right,100);c.command="workbuddy2api.openConsole",c.text="$(zap) WB2API \u542F\u52A8\u4E2D...",c.tooltip="WorkBuddy 2API \u591A\u8D26\u53F7\u7F51\u5173\uFF08\u70B9\u51FB\u6253\u5F00\u5B8C\u6574\u63A7\u5236\u53F0\uFF09",c.show(),n.subscriptions.push(c);function r(){let y={mode:s,port:a,version:te};o&&o.webview.postMessage({type:"wb2a:ext-update",state:y}),i&&i.webview.postMessage({type:"wb2a:ext-update",state:y})}async function d(){if(s==="stopped"){c.text="$(circle-slash) WB2API \u672A\u542F\u52A8",c.tooltip="WorkBuddy 2API \u7F51\u5173\u672A\u542F\u52A8 (\u70B9\u51FB\u542F\u52A8\u5E76\u6253\u5F00\u63A7\u5236\u53F0)";return}let y=await Ri(a);if(y&&y.ok){let v=typeof y.remain=="number"&&y.remain>0?y.remain>=1e4?`${(y.remain/1e3).toFixed(1)}k`:String(y.remain):null;if(c.text=`$(zap) WB2API :${a} \xB7 ${y.healthy||0}/${y.total||0}\u53F7${v?` \xB7 $(database) ${v}`:""}`,typeof F.MarkdownString=="function"){let C=new F.MarkdownString;C.isTrusted=!0,C.supportHtml=!0,C.appendMarkdown(`### \u26A1 WorkBuddy 2API \u7F51\u5173\u670D\u52A1

`),C.appendMarkdown(`- **\u8FD0\u884C\u6A21\u5F0F**: \`${s==="attached"?"\u5916\u90E8\u7F51\u5173\u63A5\u7BA1":"\u5185\u7F6E\u7F51\u5173\u8FD0\u884C"}\`
`),C.appendMarkdown(`- **\u670D\u52A1\u7AEF\u53E3**: \`127.0.0.1:${a}\`
`),C.appendMarkdown(`- **\u53EF\u7528\u8D26\u53F7**: \`${y.healthy||0} / ${y.total||0}\` \u4E2A\u6B63\u5E38\u5728\u7EBF
`),typeof y.remain=="number"&&C.appendMarkdown(`- **\u5168\u6C60\u79EF\u5206**: **${y.remain.toLocaleString()}** \u79EF\u5206
`),y.cooling>0&&C.appendMarkdown(`- **\u7194\u65AD\u4FDD\u62A4**: \`${y.cooling}\` \u4E2A\u8D26\u53F7\u5904\u4E8E\u51B7\u5374\u964D\u7EA7
`),C.appendMarkdown(`
---
`),C.appendMarkdown("[\u{1F5A5}\uFE0F \u6253\u5F00\u63A7\u5236\u53F0](command:workbuddy2api.openConsole) &nbsp;|&nbsp; [\u{1F310} \u6D4F\u89C8\u5668\u6253\u5F00](command:workbuddy2api.openBrowser) &nbsp;|&nbsp; [\u{1F4CB} \u590D\u5236\u63A5\u5165\u914D\u7F6E](command:workbuddy2api.copyEndpoints) &nbsp;|&nbsp; [\u{1F4C5} \u5168\u6C60\u7B7E\u5230](command:workbuddy2api.checkinAll)"),c.tooltip=C}else c.tooltip=`WorkBuddy 2API (${s==="attached"?"\u5916\u90E8\u63A5\u7BA1":"\u5185\u7F6E\u8FD0\u884C"}) | \u5065\u5EB7 ${y.healthy}/${y.total} | \u70B9\u51FB\u6253\u5F00\u5168\u529F\u80FD\u63A7\u5236\u53F0`}else c.text=`$(zap) WB2API :${a}`,c.tooltip=`WorkBuddy 2API \u7F51\u5173\u8FD0\u884C\u4E8E :${a} (\u70B9\u51FB\u6253\u5F00\u63A7\u5236\u53F0)`}async function u(y=!1){let v=F.workspace.getConfiguration("workbuddy2api"),C=v.get("autoStart",!0),A=v.get("port",7863),L=A===0?0:Number(A)||7863,I=String(v.get("dshHome","")||"").trim()||void 0,R=String(v.get("proxy","")||"").trim()||void 0;y&&t&&(t.stop(),t=null,s="stopped");let M=L>0?await Mi(L):null;if(M)return a=Number(M.port||L),s="attached",e.appendLine(`[gateway] \u68C0\u6D4B\u5230\u5DF2\u6709\u670D\u52A1\u8FD0\u884C\u4E8E 127.0.0.1:${a}\uFF0C\u5DF2\u65E0\u7F1D\u63A5\u7BA1\u5171\u4EAB`),await d(),r(),a;if(!C&&!y)return a=L,s="stopped",await d(),a;try{t=Fn({dshHome:I,port:L,proxy:R,skipInitialWelfare:!1,logger:{info:g=>e.appendLine(`[INFO] ${g}`),warn:g=>e.appendLine(`[WARN] ${g}`),error:(g,m)=>e.appendLine(`[ERR] ${g} ${m?.message||""}`)}}),a=await t.start(),s="embedded",e.appendLine(`[gateway] \u5185\u7F6E\u7F51\u5173\u542F\u52A8\u6210\u529F: http://127.0.0.1:${a}`)}catch(g){s="stopped",e.appendLine(`[ERR] \u5185\u7F6E\u7F51\u5173\u542F\u52A8\u5931\u8D25: ${g.message}`),F.window.showErrorMessage(`WorkBuddy 2API \u7F51\u5173\u542F\u52A8\u5931\u8D25: ${g.message}`)}return await d(),r(),a}function p(){return Js(Gt({port:a}),a,{mode:s,port:a,version:te})}function h(){if(i){i.reveal(F.ViewColumn.One);return}let y=F.window.createWebviewPanel("workbuddy2api.console","WorkBuddy 2API \u63A7\u5236\u53F0",F.ViewColumn.One,{enableScripts:!0,retainContextWhenHidden:!0});i=y,Vs(y.webview,F,()=>a,n.subscriptions),y.webview.html=p(),y.onDidDispose(()=>{i===y&&(i=null)})}let w={resolveWebviewView(y){o=y,y.webview.options={enableScripts:!0},Vs(y.webview,F,()=>a,n.subscriptions),y.webview.html=Js(Gn({port:a,mode:s,version:te}),a,{mode:s,port:a,version:te}),y.onDidDispose(()=>{o===y&&(o=null)})}};n.subscriptions.push(F.window.registerWebviewViewProvider("workbuddy2api.sidebarView",w,{webviewOptions:{retainContextWhenHidden:!0}})),n.subscriptions.push(F.commands.registerCommand("workbuddy2api.openConsole",async()=>{s==="stopped"&&await u(!1),h()}),F.commands.registerCommand("workbuddy2api.openBrowser",async()=>{s==="stopped"&&await u(!1),F.env.openExternal(F.Uri.parse(`http://127.0.0.1:${a}/console`))}),F.commands.registerCommand("workbuddy2api.refreshPool",async()=>{await d(),o&&o.webview.postMessage({type:"wb2a:ext-update",state:{mode:s,port:a}}),F.window.showInformationMessage(`WorkBuddy 2API \u72B6\u6001\u5DF2\u5237\u65B0 (:${a})`)}),F.commands.registerCommand("workbuddy2api.checkinAll",async()=>{s==="stopped"&&await u(!1);let y=Kt.default.request({host:"127.0.0.1",port:a,path:"/plugins/dsh-workbuddy2api/checkin",method:"POST",headers:{"Content-Type":"application/json"}},v=>{let C=[];v.on("data",A=>C.push(A)),v.on("end",()=>{try{let A=JSON.parse(Buffer.concat(C).toString("utf8"));F.window.showInformationMessage(A.message||"\u5168\u6C60\u6BCF\u65E5\u7B7E\u5230\u5B8C\u6210")}catch{F.window.showInformationMessage("\u5168\u6C60\u6BCF\u65E5\u7B7E\u5230\u5DF2\u89E6\u53D1")}})});y.write(JSON.stringify({all:!0})),y.end()}),F.commands.registerCommand("workbuddy2api.copyEndpoints",async()=>{let y=await F.window.showQuickPick([{label:"\u590D\u5236 OpenAI Chat / Codex Base URL",value:`http://127.0.0.1:${a}/v1`},{label:"\u590D\u5236 Claude Code (Anthropic) \u73AF\u5883\u53D8\u91CF (PowerShell)",value:`$env:ANTHROPIC_BASE_URL="http://127.0.0.1:${a}" ; $env:ANTHROPIC_API_KEY="sk-local"`},{label:"\u590D\u5236 Web \u63A7\u5236\u53F0\u5730\u5740",value:`http://127.0.0.1:${a}/console`}],{placeHolder:"\u9009\u62E9\u8981\u590D\u5236\u7684\u63A5\u5165\u914D\u7F6E"});y&&(await F.env.clipboard.writeText(y.value),F.window.showInformationMessage(`\u5DF2\u590D\u5236: ${y.label}`))}),F.commands.registerCommand("workbuddy2api.restartGateway",async()=>{await u(!0),i&&(i.webview.html=p()),F.window.showInformationMessage(`WorkBuddy 2API \u5DF2\u5C31\u7EEA (${s==="attached"?"\u63A5\u7BA1\u5916\u90E8\u7F51\u5173":"\u5185\u7F6E\u8FD0\u884C"} :${a})`)})),await u(!1),l=setInterval(()=>{d().catch(()=>{})},2e4),l.unref&&l.unref(),qt={getPort:()=>a,getMode:()=>s,dispose:()=>{l&&(clearInterval(l),l=null),t&&s==="embedded"&&(t.stop(),t=null),s="stopped"}}}function Pi(){qt&&(qt.dispose(),qt=null)}0&&(module.exports={activate,deactivate});
