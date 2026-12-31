var on=Object.create;var xt=Object.defineProperty;var nn=Object.getOwnPropertyDescriptor;var rn=Object.getOwnPropertyNames;var ln=Object.getPrototypeOf,cn=Object.prototype.hasOwnProperty;var dn=(o,e)=>{for(var t in e)xt(o,t,{get:e[t],enumerable:!0})},ra=(o,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of rn(e))!cn.call(o,a)&&a!==t&&xt(o,a,{get:()=>e[a],enumerable:!(s=nn(e,a))||s.enumerable});return o};var $=(o,e,t)=>(t=o!=null?on(ln(o)):{},ra(e||!o||!o.__esModule?xt(t,"default",{value:o,enumerable:!0}):t,o)),un=o=>ra(xt({},"__esModule",{value:!0}),o);var Zr={};dn(Zr,{activate:()=>Xr,deactivate:()=>Yr});module.exports=un(Zr);var Zt=$(require("node:http")),W=$(require("vscode"));var Je=$(require("node:fs"),1),ns=$(require("node:path"),1),Ra=$(require("node:os"),1);var te="https://copilot.tencent.com",X="https://www.codebuddy.cn",V="https://www.workbuddy.ai",ia="/v2/chat/completions",la="/v2/plugin/auth/token/refresh",ca="/v2/enterprises/personal/models",da="/console/enterprises/personal/models",ua="/v2/plugin/auth/models",pa="/v3/config",ss="/v2/billing/meter/get-user-resource",as="/billing/meter/get-user-resource",ma="/v2/billing/meter/daily-checkin";var vt="/billing/ide/trial",qe="/v2/videos/generations",ha="/activity/growth/buddy/travel/status",fa="/activity/growth/buddy/travel/depart",ga="/activity/growth/buddy/travel/claim",ba="/activity/growth/buddy/info",ya="/activity/growth/buddy/first",ka="/activity/growth/buddy/agreement",wa="/activity/growth/streak",xa="/activity/growth/redeem",va="/activity/growth/lottery/chances",_a="/activity/growth/lottery/draw",xe="/v2/report",Ta="/activity/growth/heatmap",Aa="/activity/growth/makeup-cards/use",Sa="/billing/meter/claim-gift",Ca="/billing/meter/claim-compensation";var se="1.3.23",ct="XCool-603/dsh-workbuddy2api";var P={NONE:"none",HARD_CREDIT:"hard_credit",SOFT_RATE:"soft_rate",SESSION_DEAD:"session_dead",NOT_FOUND:"not_found",MODEL_BLOCKED:"model_blocked",IMAGE_INVALID:"image_invalid",SERVER:"server",CONTENT_BLOCKED:"content_blocked",BAD_PARAMS:"bad_params",ACCOUNT_FAULT:"account_fault",PROMPT_TOO_LONG:"prompt_too_long",WAF_BLOCK:"waf_block",CLIENT:"client"};function os(o,e=[]){let t=String(o||"").replace(/credits?/gi,"").trim(),s=t.match(/x?\s*([0-9]+(?:\.[0-9]+)?)/i),a=s?Number(s[1]):null,n=Array.isArray(e)?e:[],r="";for(let i of n)if(typeof i=="string"&&i.startsWith("badge:")){let d=i.split(":");if(d[1]){r=d[1];break}}let l=a===0||r.includes("\u514D\u8D39")||/free\s*now/i.test(r),c=a!==null?`x${a.toFixed(2)}`:t||"-";return{credits:t||"",rate:c,multiplier:a,isFree:l,badge:r}}var Ia={hy4free:{efforts:["high"],defaultEffort:"high"},hy4std:{efforts:["high"],defaultEffort:"high"},"hy4-preview-x":{efforts:["high"],defaultEffort:"high"},hy3:{efforts:["high"],defaultEffort:"high"},"hy3-x":{efforts:["low","high"],defaultEffort:"high"},"glm-5.3":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.3-flash":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.3-flashx":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.2":{efforts:["medium","high"],defaultEffort:"medium"},"glm-5.0":{efforts:["medium"],defaultEffort:"medium"},"glm-5.0-turbo":{efforts:["medium"],defaultEffort:"medium"},"glm-4.7":{efforts:["medium"],defaultEffort:"medium"},"glm-4.6v":{efforts:["medium"],defaultEffort:"medium"},"minimax-m2.7":{efforts:["medium"],defaultEffort:"medium"},"minimax-m2.5":{efforts:["medium"],defaultEffort:"medium"},"minimax-m3-pay":{efforts:["medium"],defaultEffort:"medium"},"minimax-m3.1-flash":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"kimi-k3-2":{efforts:["medium"],defaultEffort:"medium"},"kimi-k3-1":{efforts:["medium"],defaultEffort:"medium"},"kimi-k3.1-pro":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k2.8-preview":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k2.5":{efforts:["medium"],defaultEffort:"medium"},"kimi-k2-thinking":{efforts:["medium"],defaultEffort:"medium"},"deepseek-v4-flash":{efforts:["high"],defaultEffort:"high"},"deepseek-v4.1-flash":{efforts:["low","high","max"],defaultEffort:"high"},"deepseek-v4-pro":{efforts:["high"],defaultEffort:"high"},"deepseek-v3-2-volc":{efforts:["medium"],defaultEffort:"medium"},"hunyuan-2.0-thinking":{efforts:["medium"],defaultEffort:"medium"},"space-bunny":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"step-5-preview":{efforts:["low","medium","high"],defaultEffort:"high"},"mimo-v2.6-pro":{efforts:["high"],defaultEffort:"high"}},Ea={"max-model":{efforts:["high"],defaultEffort:"high"},hy4free:{efforts:["high"],defaultEffort:"high"},hy4std:{efforts:["high"],defaultEffort:"high"},hy3:{efforts:["low","high"],defaultEffort:"high"},"deepseek-v4.1-flash-sg":{efforts:["low","high","max"],defaultEffort:"high"},"deepseek-v4.1-flash":{efforts:["high"],defaultEffort:"high"},"gpt-6-astra":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"gpt-6.1-sol":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gpt-6-sol":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gpt-6-luna":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gpt-5.6-sol":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"gpt-5.6-terra":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"gpt-5.6-luna":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"},"grok-4.7":{efforts:["low","medium","high","xhigh"],defaultEffort:"high"},"gemini-3.8-flash":{efforts:["low","medium","high"],defaultEffort:"high"},"glm-5.3":{efforts:["low","high","max"],defaultEffort:"high"},"glm-5.3-flash":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k3.1-pro":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k3.1-pro-highspeed":{efforts:["low","high","max"],defaultEffort:"high"},"kimi-k3":{efforts:["medium"],defaultEffort:"medium"},"minimax-m3.1-flash":{efforts:["low","medium","high","xhigh","max"],defaultEffort:"high"}};function O(o){let e=os(o.credits,o.tags);return{id:o.id,bareId:o.id.replace(/^(cn|global):/i,""),name:o.name,description:o.description||"",realm:o.realm,contextWindow:o.contextWindow||2e5,maxTokens:o.maxTokens||32e3,supportsImages:!!o.supportsImages,supportsReasoning:!!o.supportsReasoning,supportsToolCall:!!(o.supportsToolCall??!0),supportedEfforts:o.supportedEfforts||[],defaultEffort:o.defaultEffort||"",credits:e.credits,rate:o.rate||e.rate,multiplier:o.multiplier??e.multiplier,isFree:o.isFree??e.isFree,badge:o.badge||e.badge||"",tags:o.tags||[],vendor:o.vendor||""}}var Ma=[O({id:"auto-free",name:"Auto Free (\u667A\u80FD\u514D\u8D39\u6A21\u578B\u8DEF\u7531)",description:"\u4F18\u5148\u8DEF\u7531\u5F53\u524D\u53EF\u7528 x0.00 \u514D\u8D39\u65D7\u8230\u4E0E\u8D85\u4F4E\u500D\u7387\u6A21\u578B",realm:"auto",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.00",isFree:!0,badge:"\u667A\u80FD\u514D\u8D39"}),O({id:"global:hy4flash-free",name:"Hy4 Flash Free (Global)",description:"\u6700\u65B0\u6DF7\u5143\u65D7\u8230\u6781\u901F\u514D\u8D39\u7248",realm:"global",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:quick-answer",name:"Quick Answer (Global)",description:"\u6781\u901F\u514D\u8D39\u95EE\u7B54\u6A21\u578B",realm:"global",contextWindow:2e5,maxTokens:32e3,credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:hy4free",name:"Hy4 Free (Global)",description:"\u6700\u65B0\u65D7\u8230\u6A21\u578B\uFF0CAgent\u4E0E\u591A\u6A21\u4E13\u957F",realm:"global",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:hy3",name:"Hy3 (Global)",description:"\u6DF7\u5143\u601D\u8003\u6A21\u578B\uFF0C\u589E\u5F3A\u63A8\u7406\u80FD\u529B",realm:"global",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","high"],credits:"x0.00",badge:"Free now"}),O({id:"global:gpt-6-luna",name:"GPT-6-Luna (Global)",description:"\u9AD8\u541E\u5410\u9AD8\u6027\u4EF7\u6BD4\u8F7B\u91CF\u4EFB\u52A1\u6A21\u578B",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x0.07"}),O({id:"global:glm-5.3-flash",name:"GLM-5.3-Flash (Global)",description:"\u539F\u751F\u591A\u6A21\u6001\u89C6\u89C9\u4E0E\u6781\u901F\u7F16\u7A0B\u6A21\u578B",realm:"global",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.08"}),O({id:"global:minimax-m3.1-flash",name:"MiniMax-M3.1-Flash (Global)",description:"\u539F\u751F\u591A\u6A21\u6001 Agent \u4E0E\u6781\u901F\u63A8\u7406",realm:"global",contextWindow:2e5,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.08"}),O({id:"global:deepseek-v4.1-flash",name:"DeepSeek-V4.1-Flash (Global)",description:"DeepSeek \u65D7\u8230\u6A21\u578B\uFF0C1M \u4E0A\u4E0B\u6587\u7A97\u53E3\uFF0C\u539F\u751F\u591A\u6A21\u6001\uFF0C\u56FD\u9645\u7248\u514D\u8D39",realm:"global",contextWindow:1e6,maxTokens:128e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u514D\u8D39"}),O({id:"global:deepseek-v4.1-flash-sg",name:"DeepSeek-V4.1-Flash SG (Global)",description:"DeepSeek \u65D7\u8230\u6A21\u578B\uFF08\u65B0\u52A0\u5761\u8282\u70B9\uFF0Cx0.11 \u6536\u8D39\uFF09",realm:"global",contextWindow:1e6,maxTokens:128e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.11"}),O({id:"global:gpt-5.6-luna",name:"GPT-5.6-Luna (Global)",description:"OpenAI \u8F7B\u91CF\u6A21\u578B\uFF0C\u54CD\u5E94\u5FEB\u901F",realm:"global",contextWindow:272e3,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.14"}),O({id:"global:default-model",name:"Auto (Global)",description:"\u5FEB\u901F\u54CD\u5E94\uFF0C\u9002\u5408\u65E5\u5E38\u95EE\u7B54\u548C\u7B80\u5355\u4EFB\u52A1",realm:"global",contextWindow:176e3,maxTokens:24e3,supportsImages:!0,credits:"x0.15"}),O({id:"global:hy4std",name:"Hy4 Standard (Global)",description:"\u6DF7\u5143\u65D7\u8230\u6807\u51C6\u7248",realm:"global",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.29"}),O({id:"global:glm-5.3",name:"GLM-5.3 (Global)",description:"\u80FD\u529B\u5747\u8861\uFF0C\u9002\u5408\u957F\u7A0B\u5DE5\u7A0B\u4EFB\u52A1",realm:"global",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.69"}),O({id:"global:gemini-3.8-flash",name:"Gemini-3.8-Flash (Global)",description:"\u80FD\u529B\u5747\u8861\uFF0C\u591A\u6A21\u6001\u9AD8\u6548\u63A8\u7406",realm:"global",contextWindow:1e6,maxTokens:65536,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high"],credits:"x0.95"}),O({id:"global:kimi-k3.1-pro",name:"Kimi-K3.1-Pro (Global)",description:"3\u4E07\u4EBF\u7EA7\u53C2\u6570\u5168\u80FD\u6A21\u578B",realm:"global",contextWindow:256e3,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.97"}),O({id:"global:gpt-6.1-sol",name:"GPT-6.1-Sol (Global)",description:"\u4E13\u4E3A\u590D\u6742\u7F16\u7801\u4E0E\u667A\u80FD\u4F53\u5DE5\u4F5C\u6D41\u6784\u5EFA",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x1.33",badge:"\u7F16\u7801\u4E3B\u529B"}),O({id:"global:gpt-6-sol",name:"GPT-6-Sol (Global)",description:"\u590D\u6742\u7F16\u7801\u4E0E\u957F\u7A0B Agent \u65D7\u8230",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x1.33"}),O({id:"global:max-model",name:"Max (Global)",description:"\u66F4\u5F3A\u7684\u6DF1\u5EA6\u63A8\u7406\u80FD\u529B",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,credits:"x1.33"}),O({id:"global:gpt-5.6-terra",name:"GPT-5.6-Terra (Global)",description:"OpenAI \u5747\u8861\u4E3B\u529B\u6A21\u578B",realm:"global",contextWindow:272e3,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x1.39"}),O({id:"global:kimi-k3.1-pro-highspeed",name:"Kimi-K3.1-Pro-Highspeed (Global)",description:"2-3x \u6781\u901F\u8F93\u51FA\u65D7\u8230",realm:"global",contextWindow:256e3,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x1.56"}),O({id:"global:kimi-k3",name:"Kimi-K3 (Global)",description:"\u590D\u6742\u957F\u7A0B\u4E0E\u524D\u7AEF\u5F00\u53D1\u4E13\u957F",realm:"global",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,credits:"x1.62"}),O({id:"global:grok-4.7",name:"Grok-4.7 (Global)",description:"SpaceXAI \u524D\u6CBF\u7F16\u7A0B\u4E0E\u79D1\u7814\u5DE5\u4F5C\u6A21\u578B",realm:"global",contextWindow:256e3,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh"],credits:"x1.90"}),O({id:"global:gpt-5.6-sol",name:"GPT-5.6-Sol (Global)",description:"OpenAI \u6DF1\u5EA6\u957F\u7A0B\u63A8\u7406",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x3.47"}),O({id:"global:gpt-6-astra",name:"GPT-6-Astra (Global)",description:"OpenAI \u9876\u7EA7\u590D\u6742\u63A8\u7406\u65D7\u8230",realm:"global",contextWindow:272e3,maxTokens:72e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x6.67",badge:"\u6700\u9AD8\u500D\u7387"}),O({id:"cn:hy4flash-free",name:"Hy4 Flash \u9650\u65F6\u514D\u8D39 (CN)",description:"\u6DF7\u5143\u65D7\u8230\u6781\u901F\u9650\u65F6\u514D\u8D39\u7248",realm:"cn",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u9650\u65F6\u514D\u8D39"}),O({id:"cn:hy4free",name:"Hy4 \u9650\u65F6\u514D\u8D39 (CN)",description:"\u6700\u65B0\u65D7\u8230\u6A21\u578B\uFF0CAgent\u4E0E\u591A\u6A21\u4E13\u957F",realm:"cn",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["high"],credits:"x0.00",badge:"\u9650\u65F6\u514D\u8D39"}),O({id:"cn:hy3",name:"Hy3 \u9650\u65F6\u514D\u8D39 (CN)",description:"\u6DF7\u5143\u601D\u8003\u6A21\u578B\uFF0C\u589E\u5F3A\u63A8\u7406\u80FD\u529B",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,credits:"x0.00",badge:"\u9650\u65F6\u514D\u8D39"}),O({id:"cn:hunyuan-2.0-thinking",name:"Hunyuan-2.0-Thinking (CN)",description:"\u6DF7\u5143 2.0 \u601D\u8003\u8F7B\u91CF\u6A21\u578B",realm:"cn",contextWindow:128e3,maxTokens:16e3,supportsReasoning:!0,credits:"x0.04"}),O({id:"cn:hy3-x",name:"Hy3-X (CN)",description:"\u6DF7\u5143\u601D\u8003\u589E\u5F3A\u7248",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","high"],credits:"x0.05"}),O({id:"cn:glm-5.3-flash",name:"GLM-5.3-Flash (CN)",description:"\u539F\u751F\u591A\u6A21\u6001\u89C6\u89C9\u6A21\u578B",realm:"cn",contextWindow:1e6,maxTokens:131072,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.08"}),O({id:"cn:glm-5.3-flashx",name:"GLM-5.3-FlashX (CN)",description:"\u6781\u901F\u589E\u5F3A\u63A8\u7406\u591A\u6A21\u6001\u6A21\u578B",realm:"cn",contextWindow:1e6,maxTokens:131072,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.14"}),O({id:"cn:minimax-m3.1-flash",name:"MiniMax-M3.1-Flash (CN)",description:"\u6781\u901F\u7F16\u7A0B\u4E0E\u529E\u516C\u591A\u6A21\u6001",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.08"}),O({id:"cn:space-bunny",name:"Space-Bunny (CN)",description:"\u6781\u5FEB\u7F16\u7801\u533F\u540D\u5927\u6A21\u578B\uFF0C\u652F\u6301\u591A\u6A21\u6001",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","medium","high","xhigh","max"],credits:"x0.08"}),O({id:"cn:deepseek-v4.1-flash",name:"DeepSeek-V4.1-Flash (CN)",description:"V4.1-Flash \u6700\u65B0\u7248\uFF0C1M \u4E0A\u4E0B\u6587\uFF0C\u539F\u751F\u591A\u6A21\u6001",realm:"cn",contextWindow:1e6,maxTokens:128e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.11"}),O({id:"cn:glm-4.6v",name:"GLM-4.6V (CN)",description:"\u89C6\u89C9\u591A\u6A21\u6001\u6A21\u578B",realm:"cn",contextWindow:128e3,maxTokens:16e3,supportsImages:!0,credits:"x0.11"}),O({id:"cn:mimo-v2.6-pro",name:"MiMo-V2.6-Pro (CN)",description:"Xiaomi \u65D7\u8230\u63A8\u7406\u6A21\u578B",realm:"cn",contextWindow:256e3,maxTokens:32e3,supportsReasoning:!0,credits:"x0.13"}),O({id:"cn:fast-model",name:"\u5FEB\u901F Fast (CN)",description:"\u4F18\u5148\u54CD\u5E94\u901F\u5EA6\uFF0C\u9002\u5408\u7B80\u5355\u95EE\u7B54",realm:"cn",contextWindow:2e5,maxTokens:32e3,credits:"x0.15"}),O({id:"cn:deepseek-v4-flash",name:"DeepSeek-V4-Flash (CN)",description:"1M \u4E0A\u4E0B\u6587\u65D7\u8230\u5FEB\u901F\u7248",realm:"cn",contextWindow:1e6,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.17"}),O({id:"cn:minimax-m2.5",name:"MiniMax-M2.5 (CN)",description:"\u7ECF\u5178\u5747\u8861\u5BF9\u8BDD\u6A21\u578B",realm:"cn",contextWindow:2e5,maxTokens:32e3,credits:"x0.18"}),O({id:"cn:glm-4.7",name:"GLM-4.7 (CN)",description:"\u667A\u8C31\u8F7B\u91CF\u4EE3\u7801\u6A21\u578B",realm:"cn",contextWindow:128e3,maxTokens:16e3,credits:"x0.23"}),O({id:"cn:hy4std",name:"Hy4 Standard (CN)",description:"\u6DF7\u5143\u65D7\u8230\u6807\u51C6\u7248",realm:"cn",contextWindow:96e4,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.29"}),O({id:"cn:step-5-preview",name:"Step-5-Preview (CN)",description:"\u9636\u8DC3 StepFun \u65D7\u8230\u57FA\u6A21",realm:"cn",contextWindow:256e3,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","medium","high"],credits:"x0.33"}),O({id:"cn:kimi-k2.5",name:"Kimi-K2.5 (CN)",description:"\u957F\u6587\u672C\u901A\u7528\u6A21\u578B",realm:"cn",contextWindow:2e5,maxTokens:32e3,credits:"x0.45"}),O({id:"cn:balanced-model",name:"\u5747\u8861 Balanced (CN)",description:"\u517C\u987E\u901F\u5EA6\u4E0E\u8D28\u91CF",realm:"cn",contextWindow:256e3,maxTokens:32e3,credits:"x0.50"}),O({id:"cn:deepseek-v4-pro",name:"DeepSeek-V4-Pro (CN)",description:"DeepSeek \u6DF1\u5EA6\u79D1\u7814/\u4EE3\u7801\u65D7\u8230",realm:"cn",contextWindow:1e6,maxTokens:64e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.51"}),O({id:"cn:glm-5.3",name:"GLM-5.3 (CN)",description:"\u590D\u6742\u8F6F\u4EF6\u5DE5\u7A0B\u4E0E\u957F\u7A0B Agent \u65D7\u8230",realm:"cn",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.69"}),O({id:"cn:glm-5.2",name:"GLM-5.2 (CN)",description:"1M \u4E0A\u4E0B\u6587\uFF0C\u591C\u95F4\u6298\u6263\u6A21\u578B",realm:"cn",contextWindow:1e6,maxTokens:32e3,supportsImages:!0,supportsReasoning:!0,credits:"x0.79",badge:"\u591C\u95F4\u6298\u6263"}),O({id:"cn:kimi-k3.1-pro",name:"Kimi-K3.1-Pro (CN)",description:"Kimi 3\u4E07\u4EBF\u53C2\u6570\u5168\u80FD\u5347\u7EA7\u7248",realm:"cn",contextWindow:256e3,maxTokens:32e3,supportsReasoning:!0,supportedEfforts:["low","high","max"],credits:"x0.97"}),O({id:"cn:kimi-k3-1",name:"Kimi-K3-1 (CN)",description:"\u590D\u6742\u957F\u7A0B\u4E0E\u524D\u7AEF\u5F00\u53D1\u4E13\u957F",realm:"cn",contextWindow:2e5,maxTokens:32e3,supportsReasoning:!0,credits:"x1.62"}),O({id:"hunyuan-image-v3.0",name:"Hunyuan Image 3.0 \u6DF7\u5143\u6587\u751F\u56FE",description:"\u6DF7\u5143\u6587\u751F\u56FE\u9AD8\u6E05\u5927\u6A21\u578B (/v1/images/generations)",realm:"cn",contextWindow:8192,maxTokens:2048,supportsImages:!1,rate:"\u751F\u56FE",badge:"\u6587\u751F\u56FE",tags:["text-to-image"]}),O({id:"hunyuan-image-v2.0-general-edit",name:"Hunyuan Image 2.0 \u6DF7\u5143\u56FE\u751F\u56FE/\u4FEE\u56FE",description:"\u6DF7\u5143\u56FE\u7247\u7F16\u8F91\u4E0E\u91CD\u7ED8\u5927\u6A21\u578B (/v1/images/edits)",realm:"cn",contextWindow:8192,maxTokens:2048,supportsImages:!0,rate:"\u4FEE\u56FE",badge:"\u56FE\u751F\u56FE",tags:["image-to-image"]}),O({id:"kling-video-v3",name:"Kling 3.0 \u53EF\u7075\u89C6\u9891\u76F4\u51FA",description:"\u6587\u751F\u89C6\u9891 / \u56FE\u751F\u89C6\u9891\u5927\u6A21\u578B",realm:"video",contextWindow:8192,maxTokens:2048,supportsImages:!0,rate:"\u89C6\u9891",badge:"\u53EF\u70753.0"}),O({id:"minimax-video-h3",name:"MiniMax-H3 \u6D77\u87BA\u89C6\u9891\u76F4\u51FA",description:"\u6D77\u87BA\u9AD8\u6E05\u89C6\u9891\u751F\u6210\u6A21\u578B",realm:"video",contextWindow:8192,maxTokens:2048,supportsImages:!0,rate:"\u89C6\u9891",badge:"\u6D77\u87BAH3"})],ve={"deepseek-chat":"cn:deepseek-v4.1-flash","deepseek-reasoner":"cn:deepseek-v4-pro","gpt-4o":"global:gpt-6.1-sol","gpt-4o-mini":"global:gpt-6-luna","claude-3-5-sonnet":"global:gpt-6.1-sol","claude-3-7-sonnet":"global:gpt-6-astra","gemini-flash":"global:gemini-3.8-flash","kling-v3-std":"kling-video-v3","kling-v3-pro":"kling-video-v3",keling:"kling-video-v3",hailuo:"minimax-video-h3"};var Ae={checkinHours:[9,21],travelHours:[9,21],tasksHours:[11],schoolHours:[12],catHours:[1],keepaliveHours:[22],activityReportCount:5,checkinEnabled:!0,travelEnabled:!0,tasksEnabled:!0,schoolEnabled:!0,catEnabled:!0,keepaliveEnabled:!0},Ba={enabled:!1,allowedIPs:[],allowLocalhost:!0},Tt={enabled:!1,webhooks:[],events:["ban","401","cooling","low_credit"],minCredit:50},At={authDir:"",gatewayPort:7863,apiKey:"",webPassword:"",allowRegister:!1,portalAsHome:!1,maxInFlightCN:3,maxInFlightGlobal:2,queueTimeoutMs:6e4,streamIdleTimeoutMs:9e4,deviceTokenPath:"",autoCheckin:!0,autoTravel:!0,autoTasks:!0,autoRefreshToken:!0,autoFreeEnabled:!0,expiringSoonHours:168,idleWeightPerHour:.5,idleWeightMax:5,costExploreIntervalMs:1800*1e3,promptMode:"none",promptText:"",proxy:"",enabledModels:[],aliases:{...ve},modelRoutes:{},freeModels:["global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:quick-answer","global:hy4free","cn:hy4free"],observedPaidModels:[],schedule:{...Ae},ipWhitelist:{...Ba},alerts:{...Tt}};function Ke(o,e){if(!Array.isArray(o)||o.length===0)return[...e];let t=o.map(s=>Number(s)).filter(s=>Number.isInteger(s)&&s>=0&&s<=23);return t.length>0?[...new Set(t)].sort((s,a)=>s-a):[...e]}function _t(o){let e=o&&typeof o=="object"?o:{},t=e.schedule&&typeof e.schedule=="object"?e.schedule:{},s=e.ipWhitelist&&typeof e.ipWhitelist=="object"?e.ipWhitelist:{},a=e.alerts&&typeof e.alerts=="object"?e.alerts:{};return{...At,...e,aliases:{...ve,...e.aliases&&typeof e.aliases=="object"?e.aliases:{}},modelRoutes:e.modelRoutes&&typeof e.modelRoutes=="object"?{...e.modelRoutes}:{},enabledModels:Array.isArray(e.enabledModels)?[...e.enabledModels]:[],freeModels:Array.isArray(e.freeModels)&&e.freeModels.length>0?[...e.freeModels]:[...At.freeModels],observedPaidModels:Array.isArray(e.observedPaidModels)?[...new Set(e.observedPaidModels.map(n=>String(n||"").trim().toLowerCase()).filter(Boolean))]:[],schedule:{...Ae,...t,checkinHours:Ke(t.checkinHours,Ae.checkinHours),travelHours:Ke(t.travelHours,Ae.travelHours),tasksHours:Ke(t.tasksHours,Ae.tasksHours),schoolHours:Ke(t.schoolHours,Ae.schoolHours),catHours:Ke(t.catHours,Ae.catHours),keepaliveHours:Ke(t.keepaliveHours,Ae.keepaliveHours),activityReportCount:Math.max(1,Number(t.activityReportCount??Ae.activityReportCount)||5)},ipWhitelist:{...Ba,...s,allowedIPs:Array.isArray(s.allowedIPs)?[...s.allowedIPs]:[],allowLocalhost:s.allowLocalhost!==void 0?!!s.allowLocalhost:!0},alerts:{...Tt,...a,webhooks:Array.isArray(a.webhooks)?a.webhooks.filter(Boolean):[],events:Array.isArray(a.events)&&a.events.length>0?[...a.events]:[...Tt.events],minCredit:Math.max(0,Number(a.minCredit??Tt.minCredit)||0)}}}var St=class{constructor(e={},t={}){let s=typeof t=="string"?t:t?.dshHome;this.dshHome=s||process.env.DSH_HOME||ns.default.join(Ra.default.homedir(),".dsh"),this.configPath=ns.default.join(this.dshHome,".workbuddy2api-config.json");let a=e&&typeof e=="object"?e:{};this.data=_t(a),this.load(a)}load(e={}){try{if(Je.default.existsSync(this.configPath)){let t=JSON.parse(Je.default.readFileSync(this.configPath,"utf8")),s=["global:hy4free,cn:hy4free,global:deepseek-v4.1-flash-sg,global:hy3,cn:hy3","global:hy4free,cn:hy4free,global:deepseek-v4.1-flash,global:deepseek-v4.1-flash-sg,global:hy3,cn:hy3"],a=!1;if(Array.isArray(t.freeModels)){let n=t.freeModels.map(r=>String(r||"").trim().toLowerCase()).join(",");s.includes(n)&&(t.freeModels=[...At.freeModels],a=!0)}this.data=_t({...e,...t}),a&&this.save()}}catch(t){console.warn("[config-store] \u8BFB\u53D6\u6301\u4E45\u5316\u914D\u7F6E\u5F02\u5E38:",t.message)}return this.data}get(e){return this.data[e]}getAll(){return _t(this.data)}update(e={}){let t={...this.data};for(let[s,a]of Object.entries(e))a!==void 0&&(s==="aliases"&&a&&typeof a=="object"?t.aliases={...a}:s==="modelRoutes"&&a&&typeof a=="object"?t.modelRoutes={...a}:s==="schedule"&&a&&typeof a=="object"?t.schedule={...t.schedule,...a}:s==="ipWhitelist"&&a&&typeof a=="object"?t.ipWhitelist={...t.ipWhitelist,...a}:s==="alerts"&&a&&typeof a=="object"?t.alerts={...t.alerts,...a}:s==="enabledModels"&&Array.isArray(a)?t.enabledModels=[...a]:s==="freeModels"&&Array.isArray(a)?t.freeModels=[...a]:s==="observedPaidModels"&&Array.isArray(a)?t.observedPaidModels=[...a]:s in At&&(t[s]=a));return this.data=_t(t),this.save(),this.getAll()}save(){try{Je.default.existsSync(this.dshHome)||Je.default.mkdirSync(this.dshHome,{recursive:!0}),Je.default.writeFileSync(this.configPath,JSON.stringify(this.data,null,2),{mode:384})}catch(e){console.warn("[config-store] \u4FDD\u5B58\u914D\u7F6E\u5931\u8D25:",e.message)}}};var re=$(require("node:fs"),1),ge=$(require("node:path"),1),is=$(require("node:os"),1);function Me(o){if(!o||typeof o!="string")return null;let e=o.split(".");if(e.length<2)return null;try{let t=e[1].replace(/-/g,"+").replace(/_/g,"/"),s=t.length%4===0?"":"=".repeat(4-t.length%4),a=Buffer.from(t+s,"base64").toString("utf8");return JSON.parse(a)}catch{return null}}var Ct=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||ge.default.join(is.default.homedir(),".dsh"),this.storePath=ge.default.join(this.dshHome,".workbuddy2api-accounts.json"),this.authDir=e.authDir||"",this.skipDiscovery=!!e.skipDiscovery,this.accounts=new Map,this.activeUid=null,this._authWatchTimer=null,this._lastAuthFingerprint="",this._fileSignatures=new Map,this.init()}init(){try{if(re.default.existsSync(this.storePath)){let e=JSON.parse(re.default.readFileSync(this.storePath,"utf8"));if(Array.isArray(e.accounts))for(let t of e.accounts)t.account?.uid&&(t.disabled=!!t.disabled,t.disabledReason=t.disabledReason||"",t.manualDisabled=!!t.manualDisabled,t.manualDisabledReason=t.manualDisabledReason||"",t.disabled&&!t.manualDisabled&&t.disabledReason.startsWith("\u8D26\u53F7\u5F02\u5E38(11140)")&&!/request illegal|account blocked/i.test(t.disabledReason)&&(t.disabled=!1,t.disabledReason=""),this.accounts.set(t.account.uid,t));e.activeUid&&(this.activeUid=e.activeUid)}}catch(e){console.warn("[account-store] \u8BFB\u53D6\u4E3B\u5B58\u50A8\u5F02\u5E38:",e.message)}if(!this.skipDiscovery){let e=[this.authDir,ge.default.join(this.dshHome,"workbuddy2api-auths"),"c:\\Work\\workbody\\workbuddy2api\\auths",ge.default.join(process.cwd(),"auths")].filter(Boolean);for(let t of[...new Set(e)])this.importFromAuthDir(t);this.importFromCodeBuddyCli()}if((!this.activeUid||!this.accounts.has(this.activeUid))&&this.accounts.size>0){let e=this.getAll().find(t=>!this.isAccountUnavailable(t));this.activeUid=e?.account?.uid||this.accounts.keys().next().value}this.save()}importFromAuthDir(e,t={}){if(!e||!re.default.existsSync(e))return{added:0,updated:0};let s=0,a=0,n=!!t.updateExisting;try{let r=re.default.readdirSync(e).filter(l=>l.endsWith(".json"));for(let l of r)try{let c=ge.default.join(e,l),i=re.default.statSync(c),d=`${i.mtimeMs}|${i.size}`;if(n&&this._fileSignatures.get(c)===d)continue;let u=JSON.parse(re.default.readFileSync(c,"utf8")),p=u.account?.uid||u.uid;if(!p)continue;let h=u.auth?.realm||u.realm||(l.includes("cn")?"cn":"global"),k=u.auth?.accessToken||u.accessToken||"",b=u.auth?.refreshToken||u.refreshToken||"",v=u.auth?.expiresAt||u.expiresAt||0,I=u.auth?.domain||u.domain||"";if(this.accounts.has(p)){if(n){let A=this.accounts.get(p),D=!!(k&&k!==A.auth?.accessToken),C=!!(b&&b!==A.auth?.refreshToken);(D||C)&&(A.auth={...A.auth||{},realm:h||A.auth?.realm||"cn",accessToken:k||A.auth?.accessToken||"",refreshToken:b||A.auth?.refreshToken||"",expiresAt:v||A.auth?.expiresAt||0,domain:I||A.auth?.domain||""},D&&(A.disabled=!1,A.disabledReason="",A.sessionDeadStreak=0),A.updatedAt=Date.now(),a++)}}else{let A={account:{uid:p,nickname:u.account?.nickname||u.nickname||`Account-${p.slice(0,8)}`,enterpriseId:u.account?.enterpriseId||u.enterpriseId||"",provider:u.account?.provider||u.provider||""},auth:{realm:h,accessToken:k,refreshToken:b,expiresAt:v,domain:I},disabled:!!u.disabled,disabledReason:u.disabledReason||"",manualDisabled:!!u.manualDisabled,manualDisabledReason:u.manualDisabledReason||"",source:"workbuddy2api-auths",updatedAt:Date.now()};this.accounts.set(p,A),s++}this._fileSignatures.set(c,d)}catch{}}catch(r){console.warn("[account-store] \u5BFC\u5165 auths \u76EE\u5F55\u5F02\u5E38:",r.message)}return{added:s,updated:a}}importFromCodeBuddyCli(){let e=process.env.LOCALAPPDATA||ge.default.join(is.default.homedir(),"AppData","Local"),t=ge.default.join(e,"CodeBuddyExtension","Data","Public","auth");if(re.default.existsSync(t))try{let s=re.default.readdirSync(t).filter(a=>a.endsWith(".info"));for(let a of s)try{let n=re.default.readFileSync(ge.default.join(t,a),"utf8"),r=JSON.parse(n),l=r.uid||r.account?.uid,c=r.token||r.accessToken||r.access_token;l&&c&&!this.accounts.has(l)&&this.accounts.set(l,{account:{uid:l,nickname:r.nickname||r.userName||"CodeBuddy-CLI",enterpriseId:r.enterpriseId||""},auth:{realm:r.realm||"cn",accessToken:c,refreshToken:r.refreshToken||r.refresh_token||"",expiresAt:Date.now()+36e5*2,domain:r.domain||""},disabled:!1,disabledReason:"",source:"codebuddy-cli",updatedAt:Date.now()})}catch{}}catch{}}save(){try{re.default.existsSync(this.dshHome)||re.default.mkdirSync(this.dshHome,{recursive:!0});let e={activeUid:this.activeUid,accounts:Array.from(this.accounts.values())};re.default.writeFileSync(this.storePath,JSON.stringify(e,null,2),{mode:384})}catch(e){console.warn("[account-store] \u4FDD\u5B58\u8D26\u53F7\u5B58\u50A8\u5931\u8D25:",e.message)}}getAll(){return Array.from(this.accounts.values())}get(e){return this.accounts.get(e)}getActive(){return this.activeUid&&this.accounts.has(this.activeUid)?this.accounts.get(this.activeUid):this.accounts.values().next().value||null}setActive(e){return this.accounts.has(e)?(this.activeUid=e,this.save(),!0):!1}isAccountUnavailable(e){return!!(e?.disabled||e?.manualDisabled)}setDisabled(e,t,s=""){let a=this.accounts.get(e);return a?(a.disabled=!!t,a.disabledReason=t?s||"\u7CFB\u7EDF\u505C\u7528":"",a.manualDisabled=!!t,a.manualDisabledReason=t?s||"\u624B\u52A8\u505C\u7528":"",a.updatedAt=Date.now(),this.save(),!0):!1}setAutoDisabled(e,t,s=""){let a=this.accounts.get(e);return a?(a.disabled=!!t,a.disabledReason=t?s||"\u81EA\u52A8\u7194\u65AD\u7981\u7528":"",a.updatedAt=Date.now(),this.save(),!0):!1}setManualDisabled(e,t,s="manual"){let a=this.accounts.get(e);if(!a)return!1;let n=!!a.manualDisabled;return a.manualDisabled=!!t,a.manualDisabledReason=t?s||"manual":"",a.updatedAt=Date.now(),this.save(),{found:!0,changed:n!==a.manualDisabled,acc:a}}reviveAccount(e){let t=this.accounts.get(e);if(!t)return!1;let s=!!(t.disabled||t.disabledReason);return t.disabled=!1,t.disabledReason="",t.sessionDeadStreak=0,t.updatedAt=Date.now(),this.save(),{found:!0,changed:s,acc:t}}updateAccountToken(e,t,s="",a=7200){let n=this.accounts.get(e);return n?(t&&(n.auth.accessToken=String(t).trim()),s&&(n.auth.refreshToken=String(s).trim()),n.auth.expiresAt=Date.now()+Math.max(300,Number(a||7200))*1e3,n.disabled=!1,n.disabledReason="",n.manualDisabled=!1,n.manualDisabledReason="",n.sessionDeadStreak=0,n.updatedAt=Date.now(),this.save(),n):null}upsert(e){let t=e.account?.uid;if(!t)throw new Error("Account must have a valid uid");let s=this.accounts.get(t),a={...s,...e,account:{...s?.account||{},...e.account},auth:{...s?.auth||{},...e.auth},disabled:e.disabled!==void 0?!!e.disabled:!!s?.disabled,disabledReason:e.disabledReason??s?.disabledReason??"",manualDisabled:e.manualDisabled!==void 0?!!e.manualDisabled:!!s?.manualDisabled,manualDisabledReason:e.manualDisabledReason??s?.manualDisabledReason??"",updatedAt:Date.now()};return this.accounts.set(t,a),this.activeUid||(this.activeUid=t),this.save(),a}delete(e){let t=this.accounts.delete(e);return this.activeUid===e&&(this.activeUid=this.accounts.keys().next().value||null),this.save(),t}getAuthWatchDirs(){return[...new Set([this.authDir,ge.default.join(this.dshHome,"workbuddy2api-auths")].filter(Boolean))]}_computeAuthDirsFingerprint(e=this.getAuthWatchDirs()){let t=[];for(let s of e)if(!(!s||!re.default.existsSync(s)))try{let a=re.default.readdirSync(s).filter(n=>n.endsWith(".json")).sort();for(let n of a)try{let r=re.default.statSync(ge.default.join(s,n));t.push(`${s}|${n}|${r.mtimeMs}|${r.size}`)}catch{}}catch{}return t.join(";")}scanAuthDirsOnce(e=this.getAuthWatchDirs()){let t=this._computeAuthDirsFingerprint(e);if(t===this._lastAuthFingerprint)return{changed:!1,added:0,updated:0};this._lastAuthFingerprint=t;let s=0,a=0;for(let n of e){let r=this.importFromAuthDir(n,{updateExisting:!0});s+=r.added,a+=r.updated}if(s>0||a>0){if((!this.activeUid||!this.accounts.has(this.activeUid))&&this.accounts.size>0){let n=this.getAll().find(r=>!this.isAccountUnavailable(r));this.activeUid=n?.account?.uid||this.accounts.keys().next().value}return this.save(),console.log(`[account-store] auths \u76EE\u5F55\u70ED\u91CD\u8F7D\u5B8C\u6210: \u65B0\u589E ${s}, \u66F4\u65B0 ${a}`),{changed:!0,added:s,updated:a}}return{changed:!1,added:0,updated:0}}startAuthDirWatch(e=5e3,t=null){if(this._authWatchTimer)return;let s=t&&Array.isArray(t)?t:this.getAuthWatchDirs();this._lastAuthFingerprint=this._computeAuthDirsFingerprint(s),this._authWatchTimer=setInterval(()=>{try{this.scanAuthDirsOnce(s)}catch(a){console.warn("[account-store] auths \u76EE\u5F55\u70ED\u91CD\u8F7D\u8F6E\u8BE2\u5F02\u5E38:",a.message)}},Math.max(50,Number(e)||5e3)),this._authWatchTimer.unref&&this._authWatchTimer.unref()}stopAuthDirWatch(){this._authWatchTimer&&(clearInterval(this._authWatchTimer),this._authWatchTimer=null)}};var et=$(require("node:fs"),1),Ms=$(require("node:path"),1);function De(o){return o.auth?.realm==="global"?V:te}function Ve(o){let e=De(o),t={Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:e,Referer:`${e}/`,"X-Requested-With":"XMLHttpRequest","User-Agent":"WorkBuddy/1.2.34 WorkBuddy/1.2.34 CLI/1.2.34"};return o.auth?.accessToken&&(t.Authorization=`Bearer ${o.auth.accessToken}`),o.account?.uid&&(t["X-User-Id"]=o.account.uid),o.account?.enterpriseId&&(t["X-Enterprise-Id"]=o.account.enterpriseId),t}async function dt(o,e=fetch){if(o.auth?.realm==="global")return null;let s=`${De(o)}${ba}`;try{let a=await e(s,{method:"GET",headers:Ve(o)}),n=await a.json().catch(()=>({}));if(!a.ok||n.code!==0&&n.code!==200)return null;let r=n.data?.buddy;return!r||typeof r!="object"||!r.id?null:{id:r.id,name:r.name||"\u795E\u79D8\u5C0F\u732B"}}catch{return null}}async function ls(o,e=fetch){let s=`${De(o)}${ka}`,a=await e(s,{method:"POST",headers:Ve(o),body:JSON.stringify({agree:!0})}),n=await a.json().catch(()=>({}));return a.ok&&(n.code===0||n.code===200)}async function Xe(o,e=fetch){let s=`${De(o)}${ya}`;try{let a=await e(s,{method:"POST",headers:Ve(o),body:JSON.stringify({})}),n=await a.json().catch(()=>({})),r=(n.msg||"").toLowerCase();return a.ok&&(n.code===0||n.code===200)?{ok:!0,credit:300,message:"\u9886\u517B\u7B2C\u4E00\u53EA\u5C0F\u732B\u6210\u529F\uFF0C\u83B7\u5F97 +300 \u79EF\u5206\uFF01"}:a.status===400&&r.includes("first_buddy task not completed yet")?{ok:!1,incomplete:!0,message:"\u9886\u517B\u524D\u7F6E\u95E8\u69DB\u672A\u8FBE\u6210(\u9700\u5148\u5B8C\u6210\u5BF9\u8BDD\u6D3B\u8DC3\u4E0A\u62A5)"}:{ok:!1,incomplete:!1,message:n.msg||`\u9886\u517B\u8BF7\u6C42\u5931\u8D25 (HTTP ${a.status})`}}catch(a){return{ok:!1,incomplete:!1,message:a.message}}}async function It(o,e=fetch){if(o.auth?.realm==="global")return{isGlobal:!0,state:"unsupported",message:"\u56FD\u9645\u7248\u8D26\u53F7\u65E0\u732B\u732B\u65C5\u884C\u4F53\u7CFB"};let s=`${De(o)}${ha}`;try{let a=await e(s,{method:"GET",headers:Ve(o)}),n=await a.json().catch(()=>({}));if(!a.ok||n.code!==0&&n.code!==200)throw new Error(n.msg||`\u67E5\u8BE2\u65C5\u884C\u72B6\u6001\u5931\u8D25 (HTTP ${a.status})`);let r=n.data||{};return{state:r.state||"idle",dailyLimitReached:!!r.daily_limit_reached,recordId:r.record_id||0,rewardCredit:r.reward_credit||0}}catch(a){return{state:"error",error:a.message}}}async function Et(o,e=4,t=fetch){let a=`${De(o)}${fa}`,n=await t(a,{method:"POST",headers:Ve(o),body:JSON.stringify({location_id:e})}),r=await n.json().catch(()=>({}));return n.ok&&(r.code===0||r.code===200)?{ok:!0,locationId:e,message:`\u6210\u529F\u6D3E\u51FA\u732B\u732B\u524D\u5F80\u5730\u70B9 ${e}\uFF01`}:{ok:!1,message:r.msg||`\u6D3E\u51FA\u5931\u8D25 (HTTP ${n.status})`}}async function cs(o,e,t=fetch){let a=`${De(o)}${ga}`,n=await t(a,{method:"POST",headers:Ve(o),body:JSON.stringify({record_id:e})}),r=await n.json().catch(()=>({}));if(n.ok&&(r.code===0||r.code===200)){let l=r.data?.reward_credit||0;return{ok:!0,rewardCredit:l,message:`\u9886\u53D6\u65C5\u884C\u5956\u52B1\u6210\u529F\uFF0C\u83B7\u5F97 +${l} \u79EF\u5206\uFF01`}}return{ok:!1,message:r.msg||`\u9886\u53D6\u65C5\u884C\u5956\u52B1\u5931\u8D25 (HTTP ${n.status})`}}async function Ye(o,e=fetch){if(o.auth?.realm==="global")return{status:"skipped",reason:"global_account_no_travel"};let t=await dt(o,e);if(!t){await ls(o,e);let n=await Xe(o,e);if(!n.ok)return{status:"adopt_failed",detail:n.message};t=await dt(o,e)}let s=await It(o,e);if(s.state==="error")return{status:"status_error",detail:s.error};let a={buddy:t,initialStatus:s,actions:[]};if(s.state==="arrived"){let n=await cs(o,s.recordId,e);a.actions.push({action:"claim",...n});let r=await It(o,e);if(r.state==="idle"&&!r.dailyLimitReached){let l=await Et(o,4,e);a.actions.push({action:"depart",...l})}}else if(s.state==="idle")if(s.dailyLimitReached)a.actions.push({action:"skip",message:"\u4ECA\u65E5\u6D3E\u51FA\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650 (00:00 CST \u91CD\u7F6E)"});else{let n=await Et(o,4,e);a.actions.push({action:"depart",...n})}else s.state==="traveling"&&a.actions.push({action:"skip",message:`\u732B\u732B\u6B63\u5728\u65C5\u884C\u4E2D (\u8BB0\u5F55ID: ${s.recordId})\uFF0C\u7B49\u5F85\u5230\u7AD9`});return{status:"ok",results:a}}var bs=$(require("node:crypto"),1);var Pa=$(require("node:net"),1),La=$(require("node:tls"),1),us=$(require("node:http"),1),ps=$(require("node:https"),1),Da=require("node:stream"),Oa=require("node:child_process"),pn=globalThis.fetch,Oe={value:"",checkedAt:0},mn=60*1e3,Rt=15e3,hn=45e3;function ds(o){let e=String(o||"").trim();if(!e)return"";if(e.includes("=")){let t=e.split(";").map(l=>l.trim()).filter(Boolean),s=t.find(l=>l.toLowerCase().startsWith("https="))||t.find(l=>l.toLowerCase().startsWith("http="))||t.find(l=>l.toLowerCase().startsWith("socks="));if(!s)return"";let[a,n]=s.split("=");return n?/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(n)?n:`${a.toLowerCase().includes("socks")?"socks5":"http"}://${n}`:""}return/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e)?e:`http://${e}`}function Mt(){let o=process.env.HTTPS_PROXY||process.env.https_proxy||process.env.HTTP_PROXY||process.env.http_proxy||process.env.ALL_PROXY||"";if(o.trim())return ds(o);if(process.platform!=="win32")return"";let e=Date.now();if(e-Oe.checkedAt<mn)return Oe.value;Oe.checkedAt=e;try{let t=(0,Oa.execFileSync)("reg.exe",["query","HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings"],{encoding:"utf8",timeout:1500,windowsHide:!0}),s=t.match(/ProxyEnable\s+REG_DWORD\s+0x([0-9a-fA-F]+)/i);if(!(s?parseInt(s[1],16)===1:!1))return Oe.value="","";let n=t.match(/ProxyServer\s+REG_SZ\s+([^\r\n]+)/i);return Oe.value=n?ds(n[1]):"",Oe.value}catch{return Oe.value="",""}}function fn(o,e,t,s,a=Rt){return new Promise((n,r)=>{let l=o.protocol==="https:",c=Number(o.port)||(l?443:8080),i={Host:`${e}:${t}`,"Proxy-Connection":"Keep-Alive"};if(o.username||o.password){let v=Buffer.from(`${decodeURIComponent(o.username)}:${decodeURIComponent(o.password)}`).toString("base64");i["Proxy-Authorization"]=`Basic ${v}`}let u=(l?ps.default:us.default).request({host:o.hostname,port:c,method:"CONNECT",path:`${e}:${t}`,headers:i}),p=!1,h=a>0?setTimeout(()=>{p||(p=!0,s&&s.removeEventListener("abort",b),u.destroy(new Error(`Proxy CONNECT timed out after ${a}ms`)),r(new Error(`Proxy CONNECT timed out after ${a}ms`)))},a):null;h?.unref&&h.unref();let k=v=>{p||(p=!0,h&&clearTimeout(h),s&&s.removeEventListener("abort",b),v())},b=()=>{u.destroy(new Error("The operation was aborted")),k(()=>r(new Error("The operation was aborted")))};if(s){if(s.aborted)return h&&clearTimeout(h),r(new Error("The operation was aborted"));s.addEventListener("abort",b,{once:!0})}u.once("connect",(v,I)=>{if(v.statusCode!==200){I.destroy(),k(()=>r(new Error(`Proxy CONNECT failed with HTTP ${v.statusCode}`)));return}k(()=>n(I))}),u.once("error",v=>{k(()=>r(v))}),u.end()})}function Ne(o,e,t=Rt){return new Promise((s,a)=>{let n=t>0?setTimeout(()=>{i(),o.destroy(),a(new Error(`SOCKS5 handshake timed out after ${t}ms`))},t):null;n?.unref&&n.unref();let r=()=>{let d=o.read(e);d!==null&&(i(),s(d))},l=d=>{i(),a(d)},c=()=>{i(),a(new Error("SOCKS5 socket closed unexpectedly"))},i=()=>{n&&clearTimeout(n),o.off("readable",r),o.off("error",l),o.off("end",c),o.off("close",c)};o.on("readable",r),o.once("error",l),o.once("end",c),o.once("close",c),r()})}async function gn(o,e,t,s,a=Rt){let n=Number(o.port)||1080,r=await new Promise((l,c)=>{let i=Pa.default.connect(n,o.hostname),d=!1,u=a>0?setTimeout(()=>{d||(d=!0,s&&s.removeEventListener("abort",p),i.destroy(),c(new Error(`SOCKS5 proxy connect timed out after ${a}ms`)))},a):null;u?.unref&&u.unref();let p=()=>{d||(d=!0,u&&clearTimeout(u),i.destroy(new Error("The operation was aborted")),c(new Error("The operation was aborted")))};if(s){if(s.aborted)return u&&clearTimeout(u),i.destroy(),c(new Error("The operation was aborted"));s.addEventListener("abort",p,{once:!0})}i.once("connect",()=>{d||(d=!0,u&&clearTimeout(u),s&&s.removeEventListener("abort",p),l(i))}),i.once("error",h=>{d||(d=!0,u&&clearTimeout(u),s&&s.removeEventListener("abort",p),c(h))})});try{let l=!!(o.username||o.password);r.write(l?Buffer.from([5,2,0,2]):Buffer.from([5,1,0]));let c=await Ne(r,2,a);if(c[0]!==5)throw new Error("Invalid SOCKS5 version");if(c[1]===2){let p=Buffer.from(decodeURIComponent(o.username||""),"utf8"),h=Buffer.from(decodeURIComponent(o.password||""),"utf8");if(r.write(Buffer.concat([Buffer.from([1,p.length]),p,Buffer.from([h.length]),h])),(await Ne(r,2,a))[1]!==0)throw new Error("SOCKS5 authentication failed")}else if(c[1]!==0)throw new Error(`SOCKS5 unsupported auth method: ${c[1]}`);let i=Buffer.from(e,"utf8"),d=Buffer.alloc(2);d.writeUInt16BE(t,0),r.write(Buffer.concat([Buffer.from([5,1,0,3,i.length]),i,d]));let u=await Ne(r,4,a);if(u[1]!==0)throw new Error(`SOCKS5 connect error code ${u[1]}`);if(u[3]===1)await Ne(r,6,a);else if(u[3]===4)await Ne(r,18,a);else if(u[3]===3){let p=await Ne(r,1,a);await Ne(r,p[0]+2,a)}return r}catch(l){throw r.destroy(),l}}async function ms(o,e={},t=""){if(globalThis.fetch&&globalThis.fetch!==pn)return globalThis.fetch(o,e);let s=ds(t);if(!s)return fetch(o,e);let a=Number(e.connectTimeoutMs??Rt),n=Number(e.headerTimeoutMs??hn),r=new URL(s),l=new URL(String(o)),c=l.protocol==="https:",i=Number(l.port)||(c?443:80),u=r.protocol==="socks5:"||r.protocol==="socks5h:"?await gn(r,l.hostname,i,e.signal,a):await fn(r,l.hostname,i,e.signal,a),p=u;return c&&(p=await new Promise((h,k)=>{let b=!1,v=La.default.connect({socket:u,servername:l.hostname}),I=a>0?setTimeout(()=>{b||(b=!0,v.destroy(),u.destroy(),k(new Error(`TLS handshake via proxy timed out after ${a}ms`)))},a):null;I?.unref&&I.unref(),v.once("secureConnect",()=>{b||(b=!0,I&&clearTimeout(I),h(v))}),v.once("error",A=>{b||(b=!0,I&&clearTimeout(I),u.destroy(),k(A))})})),new Promise((h,k)=>{let b={};e.headers&&(typeof e.headers.forEach=="function"?e.headers.forEach((f,y)=>{b[y]=f}):Object.assign(b,e.headers));let v=null;e.body!==void 0&&e.body!==null&&(v=Buffer.isBuffer(e.body)||e.body instanceof Uint8Array?Buffer.from(e.body):Buffer.from(String(e.body),"utf8"),Object.keys(b).some(f=>f.toLowerCase()==="content-length")||(b["Content-Length"]=Buffer.byteLength(v)));let I=c?ps.default:us.default,A=new I.Agent({keepAlive:!1});A.createConnection=()=>p;let D=null,C=!1,M=n>0?setTimeout(()=>{if(C)return;e.signal&&e.signal.removeEventListener("abort",m);let f=new Error(`Upstream response header timed out after ${n}ms`);g.destroy(f),p.destroy(),k(f)},n):null;M?.unref&&M.unref();let R=()=>{M&&clearTimeout(M),e.signal&&e.signal.removeEventListener("abort",m)},g=I.request({protocol:l.protocol,hostname:l.hostname,port:i,path:`${l.pathname}${l.search}`,method:e.method||"GET",headers:b,agent:A},f=>{C=!0,M&&clearTimeout(M),D=f,f.once("end",R),f.once("close",R);let y=new Headers;for(let[E,B]of Object.entries(f.headers))Array.isArray(B)?B.forEach(L=>y.append(E,L)):B!==void 0&&y.set(E,String(B));let w=null,_=()=>(w||(w=new Promise((E,B)=>{let L=[];f.on("data",N=>L.push(Buffer.from(N))),f.on("end",()=>E(Buffer.concat(L))),f.on("error",B)})),w),x=f.statusCode||502,S=null;h({ok:x>=200&&x<300,status:x,statusText:f.statusMessage||"",headers:y,get body(){return S||(S=Da.Readable.toWeb(f)),S},async text(){return(await _()).toString("utf8")},async json(){return JSON.parse(await this.text())}})});function m(){let f=new Error("The operation was aborted");M&&clearTimeout(M),D&&D.destroy(f),g.destroy(f),p.destroy(f),C||k(f)}if(e.signal){if(e.signal.aborted){m();return}e.signal.addEventListener("abort",m,{once:!0})}g.once("error",f=>{R(),p.destroy(),C||k(f)}),v&&g.write(v),g.end()})}async function ae(o,e={},t=null,s=null){if(s&&typeof s._fetchForAccount=="function"&&t&&typeof t=="object")return s._fetchForAccount(t,o,e);let a="";return typeof t=="string"?a=t.trim():t&&typeof t=="object"?(a=String(t.proxy||t.auth?.proxy||"").trim(),!a&&t.auth?.realm==="global"&&(a=Mt())):/workbuddy\.ai/i.test(String(o||""))&&(a=Mt()),a?ms(o,e,a):fetch(o,e)}async function ce(o,e=null){if(!o||!o.auth?.accessToken)return{ok:!1,status:"NO_TOKEN",message:"\u8D26\u53F7\u672A\u767B\u5F55\u6216\u65E0\u6709\u6548\u4EE4\u724C"};let t=o.auth?.realm==="global",s=t?V:X,n=`${s}${t?vt:ma}`,r=3,l=null;for(let c=0;c<r;c++){c>0&&await new Promise(i=>setTimeout(i,c*800));try{let d=await(e||((k,b)=>ae(k,{...b,signal:AbortSignal.timeout(12e3)},o)))(n,{method:"POST",headers:{Authorization:`Bearer ${o.auth.accessToken}`,"Content-Type":"application/json",Accept:"application/json","X-User-Id":o.account?.uid||"","X-CodeBuddy-Request":"1",Origin:s,Referer:`${s}/`,"User-Agent":"WorkBuddy/5.11.3"},body:JSON.stringify({})}),u=await d.json().catch(()=>({})),p=u.msg||u.message||"",h=p.toLowerCase();if(d.ok&&(u.code===0||u.code===200))return{ok:!0,status:"SUCCESS",message:t?"\u8BD5\u7528\u989D\u5EA6\u9886\u53D6\u6210\u529F (+Trial)":"\u7B7E\u5230\u6210\u529F"};if(h.includes("\u5DF2\u7B7E\u5230")||h.includes("already")||h.includes("\u4ECA\u65E5\u5DF2\u5B8C\u6210")||h.includes("\u91CD\u590D\u7B7E\u5230")||u.code===10001||u.code===14001||u.code===14051)return{ok:!0,status:"ALREADY",message:t?"\u8BD5\u7528\u52A0\u901F\u5305\u6B64\u524D\u5DF2\u9886\u53D6\u8FC7":"\u4ECA\u65E5\u5DF2\u5B8C\u6210\u7B7E\u5230"};if(d.status>=500||d.status===429){l=p||`\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF (HTTP ${d.status}, code: ${u.code})`;continue}return{ok:!1,status:"FAIL",httpStatus:d.status,code:u.code,message:p||`\u4E0A\u6E38\u8FD4\u56DE\u9519\u8BEF (HTTP ${d.status}, code: ${u.code})`}}catch(i){l=`\u7F51\u7EDC\u5F02\u5E38: ${i.message}`}}return{ok:!1,status:"ERROR",message:l||"\u7B7E\u5230\u8BF7\u6C42\u5931\u8D25"}}var Ua=$(require("node:crypto"),1);var $e="https://www.workbuddy.cn",bn="WorkBuddy/5.5.6 WorkBuddy/5.5.6 CLI/2.137.1",fs="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36",yn="https://www.workbuddy.cn/space/d/o0KWYeynteVv06UnAZqIFm",gs={create_canvas:{kind:"canvas",target:1,title:"\u521B\u5EFA\u753B\u677F"},template_5:{kind:"template",target:5,title:"\u4F7F\u7528 5 \u4E2A\u6A21\u677F"},expert_5:{kind:"expert",target:5,title:"\u53EC\u5524 5 \u6B21\u4E13\u5BB6"},Expert_team_use_3:{kind:"team",target:3,title:"\u53EC\u5524 3 \u6B21\u4E13\u5BB6\u56E2"},skill_1:{kind:"skill",target:1,title:"\u5C1D\u9C9C\u70ED\u95E8\u6280\u80FD"},automation_1:{kind:"automation",target:1,title:"\u8BBE\u7F6E\u81EA\u52A8\u5316\u4EFB\u52A1"},playbook_prompt:{kind:"playbook",target:1,title:"\u63A2\u7D22\u4F18\u79C0\u7075\u611F"},Expert_lighthouse:{kind:"lighthouse",target:1,title:"\u4F53\u9A8C\u300C\u817E\u8BAF\u8F7B\u91CF\u4E91\u300D\u4E13\u5BB6"},Buddy_App:{kind:"buddy5",target:1,title:"\u4F53\u9A8C WorkBuddy \u300C\u53D1\u73B0\u5E94\u7528\u300D"},Buddy_App_QQ:{kind:"buddy5",target:1,title:"\u4F53\u9A8C\u4F01\u9E45\u6559\u5E08\u52A9\u624B"},Hp_Appearance:{kind:"skin",target:1,title:"\u66F4\u6362\u5916\u89C2\u76AE\u80A4"},chat_5:{kind:"chat",target:5,title:"\u548C AI \u804A\u5929 5 \u6B21"},Model_chat_GLM5_2:{kind:"glmchat",target:1,title:"\u4F53\u9A8C GLM-5.2 \u5BF9\u8BDD"},"Model_chat_GLM5.2":{kind:"glmchat",target:1,title:"\u4F53\u9A8C GLM-5.2 \u5BF9\u8BDD"},black_cat:{kind:"cat",target:3,nightOnly:!0,title:"\u591C\u732B\u5B50\u4EFB\u52A1 (23:00-08:00 CST)"},first_buddy:{kind:"buddyfirst",target:1,title:"\u9886\u517B\u7B2C\u4E00\u53EA AI \u5BA0\u7269"},RichMeow_Chat:{kind:"richmeow",target:1,title:"\u684C\u9762\u7AEF\u5BF9\u8BDD 1 \u6B21"},Library_read:{kind:"library",target:1,title:"\u4F53\u9A8C\u300C\u8D44\u6599\u5E93\u300D"},skill_share:{kind:"skillshare",target:1,title:"\u5206\u4EAB\u70ED\u95E8\u6280\u80FD\u7ED9\u597D\u53CB"},Sequential_Tasks_1:{kind:"minichat",target:1,title:"\u5C0F\u7A0B\u5E8F\u8F7B\u91CF\u5BF9\u8BDD 1 \u6B21"},school_season:{kind:"schoolseason",target:1,title:"\u5F00\u5B66\u5B63\u4E3B\u9898\u6D3B\u52A8\u4EFB\u52A1"},expert_use_maidehao:{kind:"fixed_expert",target:1,expertId:"ex_GDl31WahyIH0",title:"\u4F53\u9A8C\u300C\u4E2D\u56FD\u7535\u5546\u8FD0\u8425\u4E13\u5BB6\u300D"},expert_use_douyinyin:{kind:"fixed_expert",target:1,expertId:"ex_FbY5nlWTqDod",title:"\u4F53\u9A8C\u300C\u6296\u97F3\u7B56\u7565\u5E08\u300D"},expert_use_shangjia_xuanchuan:{kind:"fixed_expert",target:1,expertId:"ex_Weo3x2EZuSDm",title:"\u4F53\u9A8C\u300C\u5546\u5BB6\u5BA3\u4F20\u9875\u4E0E\u6D77\u62A5\u8BBE\u8BA1\u5E08\u300D"},expert_use_bowangwang:{kind:"fixed_expert",target:1,expertId:"ex_WZY136wV5aMt",title:"\u4F53\u9A8C\u300C\u76F4\u64AD\u7535\u5546\u6559\u7EC3\u300D"},WorkBuddy_Valorant:{kind:"fixed_expert",target:1,expertId:"ex_xQHHD1u5Jkua",title:"\u4F53\u9A8C\u300C\u65E0\u754F\u5951\u7EA6\u62FC\u8C46\u4E13\u5BB6\u300D"},wb_wechat_oa_subscribe_task:{unforgeable:!0,reason:"\u9700\u5173\u6CE8\u5FAE\u4FE1\u516C\u4F17\u53F7\u5916\u90E8\u56DE\u8C03"},Expert_Philanthropy:{unforgeable:!0,reason:"\u9700\u771F\u5B9E\u6350\u6B3E"}},Na=[{id:"0",name:"\u5E7B\u706F\u7247"},{id:"2",name:"\u89C6\u9891\u751F\u6210"},{id:"4",name:"\u6DF1\u5EA6\u7814\u7A76"},{id:"6",name:"\u6587\u6863\u5904\u7406"},{id:"8",name:"\u6570\u636E\u5206\u6790"}],$a=[{id:"ContentCreator",name:"\u5185\u5BB9\u521B\u4F5C\u4E13\u5BB6"},{id:"UiDesigner",name:"UI\u8BBE\u8BA1\u5E08"},{id:"DataAnalyticsReporter",name:"\u6570\u636E\u5206\u6790\u62A5\u544A\u5E08"},{id:"ChinaEcommerceOperationsExpert",name:"\u4E2D\u56FD\u7535\u5546\u8FD0\u8425\u4E13\u5BB6"},{id:"DouyinStrategist",name:"\u6296\u97F3\u7B56\u7565\u5E08"}],Ha=[{id:"CloudOpsTeam",name:"\u4E91\u8FD0\u7EF4\u56E2\u961F"},{id:"SoftwareCompany",name:"\u8F6F\u4EF6\u5F00\u53D1\u56E2\u961F"},{id:"TradingAgentTeam",name:"\u91CF\u5316\u4EA4\u6613\u56E2\u961F"}];function Bt(o,e){return Ua.default.createHash("md5").update(`${e}:${o}`).digest("hex").slice(0,36)}function kn(o){let e=o.account?.uid||"",t=o.account?.nickname||"",s=Date.now();return{timezone:"Asia/Shanghai",reportDelay:2e3,userId:e,username:t,userNickname:t,product:"SaaS",releaseDate:1789036585355,commit:"5f9692923c93033111c51ad7b003eb80204a9b75",ideName:"WorkBuddy",ideType:"WorkBuddy",ideVersion:"5.5.6",machineId:Bt(e,"machine"),sessionId:Bt(e,"session"),extName:"workbuddy-desktop",extVersion:"5.5.6",os:"win32",arch:"x64",osVersion:"10.0.26220",cpuCores:20,memorySize:24,timestamp:s,presentAt:s}}async function ut(o,e=fetch){if(o.auth?.realm==="global")return[];let s=`${te}/v2/activity/growth/tasks`;try{let a=await e(s,{method:"GET",headers:{Authorization:`Bearer ${o.auth.accessToken}`,"X-User-Id":o.account?.uid||"",Accept:"application/json, text/plain, */*","User-Agent":"WorkBuddy/1.2.34"}}),n=await a.json().catch(()=>({}));return a.ok&&(n.code===0||n.code===200)?n.data?.tasks||[]:[]}catch{return[]}}async function wn(o,e,t=fetch){if(o.auth?.realm==="global"||!e.length)return!0;let a=`${te}/v2/activity/growth/tasks/accept`;try{return(await t(a,{method:"POST",headers:{Authorization:`Bearer ${o.auth.accessToken}`,"X-User-Id":o.account?.uid||"","Content-Type":"application/json","User-Agent":"WorkBuddy/1.2.34"},body:JSON.stringify({task_codes:e})})).ok}catch{return!1}}async function Fa(o,e,t=fetch){let s=o.account?.uid||"",a=o.auth?.accessToken||"";try{let n=`${te}/activity/growth/tasks/${e}/claim`,r=await t(n,{method:"POST",headers:{Authorization:`Bearer ${a}`,"X-User-Id":s,Accept:"application/json, text/plain, */*","User-Agent":"WorkBuddy/1.2.34"}}),l=await r.json().catch(()=>({}));if(r.ok&&(l.code===0||l.code===200)){let c=l.data||{};return{ok:!0,already:!!c.already_claimed,credit:c.credit||0,energy:c.energy||0,message:c.already_claimed?"\u5956\u52B1\u5DF2\u5728\u8D26":`\u9886\u53D6\u6210\u529F (+${c.credit||0} \u79EF\u5206)`}}if(r.status===400){let c=`${$e}/activity/growth/tasks/${e}/claim`,i=await t(c,{method:"POST",headers:{Authorization:`Bearer ${a}`,Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:$e,Referer:`${$e}/profile/growth-center`,"x-client-platform":"web","User-Agent":fs,"X-User-Id":s,"X-Domain":$e}}),d=await i.json().catch(()=>({}));if(i.ok&&(d.code===0||d.code===200)){let u=d.data||{};return{ok:!0,already:!!u.already_claimed,credit:u.credit||0,energy:u.energy||0,message:u.already_claimed?"\u5956\u52B1\u5DF2\u5728\u8D26":`Web\u7AEF\u964D\u7EA7\u9886\u53D6\u6210\u529F (+${u.credit||0} \u79EF\u5206)`}}}return{ok:!1,message:l.msg||`\u9886\u53D6\u5931\u8D25 (HTTP ${r.status})`}}catch(n){return{ok:!1,message:n.message}}}function xn(o){let e=o.account?.uid||"",t=Date.now(),s=`wb-desk-${t}`,a=`${s}-req`,n=`${s}-msg`,r="deepseek-v4-flash";return[{eventCode:"agent_task_created",source:"LOCAL",name:"working",task_target:"local",mode:"craft",requestModelId:r,requestModelName:"DeepSeek V4 Flash",conversationId:s,messageId:n,userId:e},{eventCode:"chat_message_send",messageId:`${n}-assistant`,historyCount:0,traceId:a,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_request_send",inputLength:24,traceId:a,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_message_response",messageId:`${n}-assistant`,responseModelId:r,inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",firstTokenAt:t,traceId:a,conversationId:s,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_message_status",messageId:`${n}-assistant`,messageErrorCode:"0",traceId:a,rootRequestId:a,parentConversationId:s,agentName:"cli",agentType:"main",userId:e},{eventCode:"chat_request_response",mode:"craft",toolCallCount:0,inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",rootRequestId:a,parentConversationId:s,userId:e}]}function vn(o){let e=o.account?.uid||"",t="cb_y5Dy46tPQGGWtueMxXbe",s="\u4F01\u9E45\u6559\u5E08\u52A9\u624B";return[{eventCode:"buddyapp_discover_click",mode:"LOCAL",buddyId:t,buddyName:s,userId:e},{eventCode:"buddyapp_show",mode:"LOCAL",buddyId:t,buddyName:s,position:2,elementId:t,elementName:s,userId:e},{eventCode:"buddyapp_enter_click",mode:"LOCAL",buddyId:t,buddyName:s,position:2,elementId:t,elementName:s,isFirstPage:!0,userId:e},{eventCode:"buddyapp_auth_confirm_click",mode:"LOCAL",buddyId:t,buddyName:s,elementId:t,elementName:s,userId:e},{eventCode:"buddyapp_bindaccount_skip_click",mode:"LOCAL",buddyId:t,buddyName:s,elementId:t,elementName:s,userId:e}]}async function hs(o,e,t=fetch){let s=kn(o),a=e.map(c=>({...c,...s})),n=te,r=`${n}${xe}`;return(await t(r,{method:"POST",headers:{Authorization:`Bearer ${o.auth.accessToken}`,Accept:"application/json, text/plain, */*","Content-Type":"application/json;charset=UTF-8","User-Agent":bn,"X-Domain":n,"X-Product":"SaaS","X-Request-ID":`${Bt(o.account.uid,"req")}${Date.now()%1e5}`,"X-User-Id":o.account?.uid||""},body:JSON.stringify(a)})).ok}async function _n(o,e,t,s,a,n=fetch){let r=Date.now(),l=o.account?.uid||"",c={eventCode:e,timestamp:r,reportDelay:0,pageURL:t,elementId:s,elementName:a,os:"Win32",userAgent:fs,machineId:Bt(l,"webmachine"),userId:l,userNickname:o.account?.nickname||""};return(await n(`${$e}${xe}`,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json","x-client-platform":"web",Origin:$e,Referer:t,"User-Agent":fs,"X-User-Id":l,"X-Domain":$e},body:JSON.stringify([c])})).ok}async function Wa(o,e,t,s,a=fetch){let n=o.account?.uid||"",r=X,l=`${r}${xe}`,c=async i=>(await a(l,{method:"POST",headers:{Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:r,Referer:`${r}/`,"User-Agent":"WorkBuddy/1.2.34",Authorization:`Bearer ${o.auth.accessToken}`,"X-User-Id":n},body:JSON.stringify(i)})).ok;switch(t.kind){case"canvas":{let i=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"wbx_design_canvas_task_create",timestamp:i+p*200,reportDelay:0,conversationId:`wbx-conv-${i}-${p}`,requestId:`wbx-req-${i}-${p}`,source:"summon_keyword",isCustomModel:!1,name:"",inputLength:12,id:`wbx-canvas-${i}-${p}`,cost:0,isSuccessful:!0,userId:n}));return c(d)}case"template":{let i=Date.now(),d=Array.from({length:s},(u,p)=>{let h=Na[p%Na.length];return{eventCode:"agent_task_created_with_template",timestamp:i+p*200,reportDelay:0,isCustomModel:!0,id:h.id,name:h.name,requestId:`wb-tmpl-${i}-${p}`,conversationId:`wb-tmpl-conv-${i}-${p}`,userId:n}});return c(d)}case"expert":{let i=Date.now(),d=Array.from({length:s},(u,p)=>{let h=$a[p%$a.length];return{eventCode:"expert_actual_use",timestamp:i+p*200,reportDelay:0,mode:"CLOUD",id:h.id,name:h.name,expertTitle:h.name,expertType:"agent",source:"builtin",cost:0,characterCount:12,conversationId:`wb-exp-conv-${i}-${p}`,requestId:`wb-exp-req-${i}-${p}`,messageId:`wb-exp-msg-${i}-${p}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:n}});return c(d)}case"team":{let i=Date.now(),d=Array.from({length:s},(u,p)=>{let h=Ha[p%Ha.length];return{eventCode:"expert_actual_use",timestamp:i+p*200,reportDelay:0,mode:"CLOUD",id:h.id,name:h.name,expertTitle:h.name,expertType:"team",source:"builtin",cost:0,characterCount:12,conversationId:`wb-team-conv-${i}-${p}`,requestId:`wb-team-req-${i}-${p}`,messageId:`wb-team-msg-${i}-${p}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:n}});return c(d)}case"fixed_expert":{let i=Date.now(),d=t.expertId||"ex_GDl31WahyIH0",u=Array.from({length:s},(p,h)=>({eventCode:"expert_actual_use",timestamp:i+h*200,reportDelay:0,mode:"CLOUD",id:d,name:t.title||"\u6D3B\u52A8\u4E13\u5BB6",expertTitle:t.title||"\u6D3B\u52A8\u4E13\u5BB6",expertType:"agent",source:"builtin",cost:0,characterCount:12,conversationId:`wb-fexp-conv-${i}-${h}`,requestId:`wb-fexp-req-${i}-${h}`,messageId:`wb-fexp-msg-${i}-${h}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:n}));return c(u)}case"lighthouse":{let i=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"expert_actual_use",timestamp:i+p*200,reportDelay:0,mode:"CLOUD",id:"ex_2cvvUZQhDyeJ",name:"\u817E\u8BAF\u8F7B\u91CF\u4E91\u4E13\u5BB6",expertTitle:"\u817E\u8BAF\u8F7B\u91CF\u4E91\u4E13\u5BB6",type:"02-Engineering",expertType:"agent",version:"1.0.2",source:"builtin",cost:0,characterCount:12,conversationId:`wb-lh-conv-${i}-${p}`,requestId:`wb-lh-req-${i}-${p}`,messageId:`wb-lh-msg-${i}-${p}`,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",userId:n}));return c(d)}case"skill":{let i=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"skill_info",timestamp:i+p*200,reportDelay:0,skillId:"skill_2096525080079265792",skillName:"pptx",action:"use",conversationId:`wb-skill-conv-${i}-${p}`,requestId:`wb-skill-req-${i}-${p}`,userId:n}));return c(d)}case"automation":{let i=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"automated_task_create_suc",timestamp:i+p*200,reportDelay:0,name:"\u6BCF\u5468\u4E94\u81EA\u52A8\u751F\u6210\u5468\u62A5",source:"manually",modelId:"deepseek-v4-flash",conversationId:`wb-auto-conv-${i}-${p}`,requestId:`wb-auto-req-${i}-${p}`,schedule:{type:"recurring",rrule:"FREQ=WEEKLY;BYDAY=FR;BYHOUR=9;BYMINUTE=0"},prompt:"\u6BCF\u5468\u4E94\u81EA\u52A8\u6574\u7406\u672C\u5468\u5DE5\u4F5C\uFF0C\u751F\u6210\u4E00\u4EFD\u5468\u62A5\u3002",userId:n}));return c(d)}case"playbook":{let i=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"playbook_prompt_send",timestamp:i+p*200,reportDelay:0,id:"worker-ledger-freedom-dashboard",name:"\u6253\u5DE5\u4EBA\u5C0F\u8D26\u672C",promptLength:20,isOfficial:1,source:"discover",conversationId:`wb-pb-conv-${i}-${p}`,requestId:`wb-pb-req-${i}-${p}`,userId:n}));return c(d)}case"skin":{let i=Date.now(),d=Array.from({length:s},(u,p)=>({eventCode:"appearance_skin_apply",timestamp:i+p*200,reportDelay:0,action:"apply",source:"settings_close",id:"theme-tkmw7j",name:"\u548C\u5E73\u7CBE\u82F1\u6FC0\u6218\u91D1\u79CB",vipLevel:"free",series:"craft",userId:n}));return c(d)}case"chat":case"glmchat":case"cat":{let i=Date.now(),d=t.kind==="glmchat"||t.kind==="cat",u=Array.from({length:s},(p,h)=>({eventCode:"chat_request_send",timestamp:i+h*200,reportDelay:0,mode:t.kind==="cat"?"night":"craft",conversationId:`wb-chat-conv-${i}-${h}`,requestId:`wb-chat-req-${i}-${h}`,inputLength:12,requestModelId:d?"glm-5.2":"deepseek-v4-flash",requestModelName:d?"GLM-5.2":"DeepSeek V4 Flash",agentName:"default",agentType:"conversation",userId:n}));return c(u)}case"richmeow":{let i=xn(o);return hs(o,i,a)}case"buddy5":{let i=vn(o);return hs(o,i,a)}case"buddyfirst":return!!(await Xe(o,a))?.ok;case"skillshare":{let i=Date.now(),d="skill_2096525080079265792",u="pptx",p=[{eventCode:"skill_share_entry_click",skillId:d,skillName:u,skillType:"market",skillSource:"official",entry:"detail",status:"safe",actionSuccessful:!0,clickAt:i,userId:n},{eventCode:"skill_share_channel_action",skillId:d,skillName:u,skillType:"market",action:"wechat",panelAction:"click",panelType:"mini_program_card",isSuccessful:!0,cost:0,id:`share-${i}`,actionAt:i,userId:n},{eventCode:"skill_share_channel_action",skillId:d,skillName:u,skillType:"market",action:"wechat",panelAction:"success",panelType:"mini_program_card",isSuccessful:!0,cost:12,id:`share-${i}`,actionAt:i,userId:n},{eventCode:"skill_share_channel_action",skillId:d,skillName:u,skillType:"market",action:"link",panelAction:"success",panelType:"clipboard",isSuccessful:!0,cost:12,id:`share-${i}-link`,actionAt:i,userId:n}];return hs(o,p,a)}case"minichat":case"schoolseason":{let i=Date.now(),d=`wb-mp-${i}`,u={eventCode:"chat_request_send",timestamp:i,reportDelay:0,source:"mini_program",ideName:"wx_app_cloud",ideType:"WorkBuddy_MP",extName:"workbuddy-mp",extVersion:"2.4.0",mode:"chat",conversationId:d,requestId:d,inputLength:12,mentionContexts:[],mentionContextCount:0,userId:n};return t.kind==="schoolseason"&&(u.activityId="school_open_day_2026"),c([u])}case"library":return _n(o,"web_element_click",yn,"library_doc_intro_click","\u8D44\u6599\u5E93\u4ECB\u7ECD\u70B9\u51FB",a);default:return!1}}function Ze(o=new Date){let e=new Date(o.getTime()+288e5).getUTCHours();return e>=23||e<8}async function ja(o,e=fetch){if(o?.auth?.realm==="global")return{ok:!0,skipped:!0};if(!Ze())return{ok:!0,skipped:!0,reason:"outside_cst_night_window_23_08"};let t=gs.black_cat,s=await Wa(o,"black_cat",t,t.target||3,e);await new Promise(n=>setTimeout(n,1200));let a=await Fa(o,"black_cat",e);return{ok:s||a.ok,...a}}async function He(o,e=fetch){if(o.auth?.realm==="global")return{ok:!0,reason:"global_account_skipped"};let t=[],s=0,a=0,n=await ut(o,e);if(!n.length)return{ok:!1,message:"\u672A\u83B7\u53D6\u5230\u6210\u957F\u4EFB\u52A1\u5217\u8868"};let r=n.filter(c=>c.accept_status==="not_accepted").map(c=>c.task_code);r.length>0&&(await wn(o,r,e),t.push({step:"accept_tasks",count:r.length,codes:r}),n=await ut(o,e));for(let c of n){let i=c.task_code,d=gs[i];if(!d||d.unforgeable)continue;let u=c.progress?.current||0,p=c.progress?.target||d.target||1;if(c.accept_status!=="claimed"&&c.accept_status!=="completed"&&u<p){let h=p-u;try{let k=await Wa(o,i,d,h,e);t.push({step:`lightup_${i}`,title:d.title||i,count:h,ok:k})}catch(k){t.push({step:`lightup_${i}`,title:d.title||i,ok:!1,error:k.message})}}}await new Promise(c=>setTimeout(c,1500));let l=await ut(o,e);for(let c of l){let i=c.task_code,d=gs[i]||{},u=c.progress?.current||0,p=c.progress?.target||d.target||1;if(c.accept_status==="completed"||u>=p&&c.accept_status!=="claimed"){let h=await Fa(o,i,e);h.ok&&(s+=h.credit||0,a+=h.energy||0,t.push({step:`claim_${i}`,title:c.title||d.title||i,credit:h.credit,message:h.message}))}}return{ok:!0,totalTasks:n.length,creditGained:s,energyGained:a,logs:t,summary:`\u6210\u957F\u4EFB\u52A1\u5168\u81EA\u52A8\u6536\u5272\u5B8C\u6210\uFF01\u672C\u6B21\u65B0\u5165\u8D26 +${s} \u79EF\u5206\uFF0C+${a} \u80FD\u91CF`}}function mt(o){return o.auth?.realm==="global"?V:te}function Ga(o){return o.auth?.realm==="global"?V:X}function Re(o,e){let t={Accept:"application/json, text/plain, */*","Content-Type":"application/json",Origin:o,Referer:`${o}/`,"X-Requested-With":"XMLHttpRequest","User-Agent":"WorkBuddy/5.11.3 WorkBuddy/5.11.3 CLI/2.176.0"};return e.auth?.accessToken&&(t.Authorization=`Bearer ${e.auth.accessToken}`),e.account?.uid&&(t["X-User-Id"]=e.account.uid),e.account?.enterpriseId&&(t["X-Enterprise-Id"]=e.account.enterpriseId),t}function Tn(o=new Date){let t=new Date(o.getTime()+288e5);return t.setUTCDate(t.getUTCDate()-1),t.toISOString().slice(0,10)}async function Pt(o,e=5,t=fetch){if(o.auth?.realm==="global")return{ok:!0,status:"skipped_global"};let s=o.account?.uid;if(!s)return{ok:!1,message:"\u8D26\u53F7\u7F3A\u5931 UID"};let a=Ga(o),n=`${a}${xe}`,r=Date.now(),l=`wb2api-conv-${r}`,c=[];for(let i=0;i<e;i++){let d=r+i*200;c.push({eventCode:"chat_request_send",timestamp:d,reportDelay:0,mode:"craft",conversationId:l,requestId:`${l}-${i}`,inputLength:16,requestModelId:"deepseek-v4-flash",requestModelName:"DeepSeek V4 Flash",isPlan:!1,isAutoExecuteTerminal:!1,isAutoModify:!1,codebaseEnable:!1,maxToken:0,maxSteps:0,temperature:0,maxRetries:0,mentionContexts:[],knowledgeId:[],knowledgeName:[],codebaseId:"",mentionContextCount:0,command:"",expertId:"",recommendId:"",skillId:"",skillCount:0,totalCount:0,fileUri:"",presentAt:d,traceId:"",rootRequestId:l,parentConversationId:l,agentName:"default",agentType:"conversation",userId:s})}try{let i=await t(n,{method:"POST",headers:Re(a,o),body:JSON.stringify(c)}),d=await i.json().catch(()=>({}));return i.ok&&(d.code===0||d.code===200)?{ok:!0,burst:e,message:`\u6210\u529F\u4E0A\u62A5 ${e} \u6761\u5BF9\u8BDD\u6D3B\u8DC3\u4E8B\u4EF6 (\u70B9\u4EAE\u6D3B\u8DC3\u4E0E\u9886\u517B\u95E8\u69DB)`}:{ok:!1,message:d.msg||`\u4E0A\u62A5\u5931\u8D25 (HTTP ${i.status})`}}catch(i){return{ok:!1,message:`\u4E0A\u62A5\u5F02\u5E38: ${i.message}`}}}async function za(o,e,t,s=fetch){let a=Ga(o),n=[e,e.startsWith("/v2/")?e.slice(3):`/v2${e}`];try{let r={},l=0;for(let c=0;c<n.length;c++){let i=await s(`${a}${n[c]}`,{method:"POST",headers:Re(a,o),body:JSON.stringify({})});if(l=i.status,!(i.status===404&&c<n.length-1)){if(r=await i.json().catch(()=>({})),i.ok&&(r.code===0||r.code===200)){let d=Number(r.data?.credit||0);return{ok:!0,credit:d,message:`${t}\u9886\u53D6\u6210\u529F\uFF0C\u83B7\u5F97 +${d} \u79EF\u5206\uFF01`}}break}}return{ok:!1,message:r.msg||`${t}\u5DF2\u9886\u6216\u5F53\u524D\u65E0\u53EF\u9886${l?` (${l})`:""}`}}catch(r){return{ok:!1,message:r.message}}}async function Be(o,e=fetch){return za(o,Sa,"\u65B0\u624B\u793C\u5305",e)}async function Pe(o,e=fetch){return za(o,Ca,"\u6D3B\u52A8\u8865\u507F",e)}async function Lt(o,e=fetch){let t=mt(o),s=`${t}${wa}`;try{let a=await e(s,{method:"GET",headers:Re(t,o)}),n=await a.json().catch(()=>({}));if(!a.ok||n.code!==0&&n.code!==200)return{days:0,redemptionStatus:null,makeupCards:{balance:0,max:0}};let r=n.data||{};return{days:r.streak?.days||0,redemptionStatus:r.redemption_status||null,makeupCards:r.makeup_cards||{balance:0,max:0}}}catch{return{days:0,redemptionStatus:null,makeupCards:{balance:0,max:0}}}}async function ys(o,e,t=fetch){let s=mt(o),a=`${s}${xa}`,n=`redeem-${e}-${bs.default.randomUUID()}`;try{let r=await t(a,{method:"POST",headers:Re(s,o),body:JSON.stringify({tier:e,client_token:n})}),l=await r.json().catch(()=>({}));if(r.ok&&(l.code===0||l.code===200)){let c=l.data||{};return{ok:!0,tier:e,creditGranted:c.credit_granted||0,energyGranted:c.energy_granted||0,cardsGranted:c.cards_granted||0,chancesGranted:c.chances_granted||0,message:`\u6210\u529F\u5151\u6362 ${e} \u91CC\u7A0B\u7891\u5956\u52B1\uFF1A+${c.credit_granted||0} \u79EF\u5206\uFF0C\u9001 ${c.chances_granted||0} \u6B21\u62BD\u5956\uFF01`}}return{ok:!1,tier:e,message:l.msg||`\u5151\u6362 ${e} \u5931\u8D25`}}catch(r){return{ok:!1,tier:e,message:r.message}}}async function pt(o,e=fetch){let t=mt(o),s=`${t}${va}`;try{let a=await e(s,{method:"GET",headers:Re(t,o)}),n=await a.json().catch(()=>({}));return a.ok&&(n.code===0||n.code===200)&&n.data?.balance||0}catch{return 0}}async function ks(o,e=fetch){let t=mt(o),s=`${t}${_a}`,a=`draw-${bs.default.randomUUID()}`;try{let n=await e(s,{method:"POST",headers:Re(t,o),body:JSON.stringify({client_token:a})}),r=await n.json().catch(()=>({}));if(n.ok&&(r.code===0||r.code===200)){let l=r.data||{};return{ok:!0,prizeName:l.prize_name||"\u7CBE\u7F8E\u5956\u54C1",prizeType:l.prize_type||"credit",creditAmount:l.credit_amount||0,message:`\u62BD\u4E2D [${l.prize_name||"\u5956\u52B1"}] (+${l.credit_amount||0} \u79EF\u5206)`}}return{ok:!1,message:r.msg||"\u62BD\u5956\u672A\u4E2D\u6216\u6B21\u6570\u5DF2\u8017\u5C3D"}}catch(n){return{ok:!1,message:n.message}}}async function ws(o,e=fetch){if(o.auth?.realm==="global")return{ok:!1,reason:"skipped_global"};try{if(((await Lt(o,e)).makeupCards?.balance||0)<=0)return{ok:!1,reason:"no_cards"};let s=mt(o),r=(await(await e(`${s}${Ta}`,{method:"GET",headers:Re(s,o)})).json().catch(()=>({}))).data?.cells||[],l=Tn(),c=r.find(i=>i.date&&i.date.startsWith(l));if(c&&c.score===0){let i=await e(`${s}${Aa}`,{method:"POST",headers:Re(s,o),body:JSON.stringify({target_date:l})}),d=await i.json().catch(()=>({}));if(i.ok&&(d.code===0||d.code===200))return{ok:!0,patchedDate:l,message:`\u6210\u529F\u4F7F\u7528\u8865\u7B7E\u5361\u62EF\u6551\u6628\u65E5 (${l}) \u8FDE\u767B\uFF01`}}return{ok:!1,reason:"no_missed_day"}}catch(t){return{ok:!1,error:t.message}}}async function Dt(o,e=fetch){let t=[],s=0,a=await ce(o,e);if(t.push({step:"checkin",...a}),o.auth?.realm==="global"){let k=await Be(o,e);k.ok&&k.credit&&(s+=k.credit),t.push({step:"claim_gift",...k});let b=await Pe(o,e);return b.ok&&b.credit&&(s+=b.credit),t.push({step:"claim_compensation",...b}),{realm:"global",totalCreditsGained:s,log:t,summary:s>0?`\u56FD\u9645\u7248\u8BD5\u7528/\u8865\u507F\u5DF2\u5904\u7406\uFF0C\u7D2F\u8BA1 +${s} \u79EF\u5206`:a.message||"\u56FD\u9645\u7248\u8BD5\u7528\u798F\u5229\u5904\u7406\u5B8C\u6BD5"}}let n=await Pt(o,5,e);t.push({step:"report_active",...n});let r=await Be(o,e);r.ok&&r.credit&&(s+=r.credit),t.push({step:"claim_gift",...r});let l=await Pe(o,e);l.ok&&l.credit&&(s+=l.credit),t.push({step:"claim_compensation",...l});let c=await Ye(o,e);if(c.results?.actions)for(let k of c.results.actions)k.action==="claim"&&k.rewardCredit&&(s+=k.rewardCredit);t.push({step:"cat_travel",...c});let i=await Lt(o,e);t.push({step:"streak_info",streakDays:i.days,makeupCards:i.makeupCards?.balance||0});let d=i.redemptionStatus;if(d){let k=["7d","14d","28d"];for(let b of k){let v=`tier_${b}_status`;if(d[v]==="available"){let I=await ys(o,b,e);I.ok&&I.creditGranted&&(s+=I.creditGranted),t.push({step:`redeem_${b}`,...I})}}}let u=await pt(o,e),p=0;for(;u>0&&p<10;){p++;let k=await ks(o,e);k.ok&&k.creditAmount&&(s+=k.creditAmount),t.push({step:`draw_lottery_${p}`,...k}),u=await pt(o,e)}let h=await ws(o,e);h.ok&&t.push({step:"makeup_card",...h});try{let k=await He(o,e);k.ok&&k.creditGained&&(s+=k.creditGained),t.push({step:"growth_tasks",...k})}catch(k){t.push({step:"growth_tasks",ok:!1,error:k.message})}return{realm:"cn",totalCreditsGained:s,log:t,summary:`\u798F\u5229\u4E0E\u6210\u957F\u4EFB\u52A1\u5168\u5957\u62C9\u6EE1\uFF01\u7D2F\u8BA1\u5230\u8D26 +${s} \u79EF\u5206`}}async function _e(o,e){if(!o||o.auth?.realm!=="global")return{ok:!1,claimed:!1,message:"\u4EC5\u56FD\u9645\u7248 (global) \u8D26\u53F7\u652F\u6301\u9886\u53D6 Trial \u52A0\u6CB9\u5305"};let t=async()=>{let r=e?e.buildHeaders(o,!1):{Authorization:`Bearer ${o.auth.accessToken}`,"Content-Type":"application/json",Accept:"application/json","X-CodeBuddy-Request":"1",Origin:V,Referer:`${V}/`},l=await ae(`${V}${vt}`,{method:"POST",headers:r,body:JSON.stringify({}),signal:AbortSignal.timeout(12e3)},o,e),c=await l.json().catch(()=>({}));return{res:l,data:c}},{res:s,data:a}=await t();if(s.status===401&&e&&o.auth?.refreshToken)try{await e.refreshToken(o);let r=await t();s=r.res,a=r.data}catch{}return a.code===14051||typeof a.msg=="string"&&/already|14051|已领取/i.test(a.msg)?{ok:!0,claimed:!1,message:"\u8BE5\u56FD\u9645\u7248\u8D26\u53F7\u5DF2\u9886\u8FC7 Trial \u52A0\u6CB9\u5305\uFF08\u65E0\u9700\u91CD\u590D\u9886\u53D6\uFF09"}:!s.ok||a.code!==0&&a.code!==200?{ok:!1,claimed:!1,message:a.msg||`\u9886\u53D6\u5931\u8D25 (HTTP ${s.status})`}:{ok:!0,claimed:!0,message:"\u6210\u529F\u9886\u53D6\u56FD\u9645\u7248 IDE Trial \u52A0\u901F\u79EF\u5206\u5305\uFF01",data:a.data}}var _s=$(require("node:crypto"),1);var Qe=`${X}/portal/activity/school`,An=`${X}/portal/activity/freshman`,Sn=`${X}/portal/activity/teacher`,xs="school_open_day_2026",Cn="Mozilla/5.0 (Linux; Android 14; MicroMessenger/8.0.49 WeChat/0.8.0 MiniProgramEnv/android; wkbrowser xweb)",In="WorkBuddy/5.5.6 WorkBuddy/5.5.6 CLI/2.137.1",En={school_credit_6:{label:"6\u79EF\u5206",type:"credit"},school_credit_66:{label:"66\u79EF\u5206",type:"credit"},school_voucher_luckin:{label:"\u745E\u5E78\u5496\u556115\u5143\u5238",type:"voucher"},school_voucher_kfc_ok:{label:"\u80AF\u5FB7\u57FAOK\u9910\u5238",type:"voucher"},school_voucher_kfc_ice:{label:"\u80AF\u5FB7\u57FA\u51B0\u6DC7\u6DCB\u5238",type:"voucher"},school_voucher_kugou:{label:"\u9177\u72D7\u4F1A\u5458\u6708\u5361\u5238",type:"voucher"}};function vs(o,e){return _s.default.createHash("md5").update(`${e}:${o||""}`).digest("hex").slice(0,36)}function Mn(o,e={}){return{Authorization:`Bearer ${o}`,Accept:"application/json","Content-Type":"application/json","User-Agent":Cn,...e}}async function ue(o,e,t="GET",s=null,a=fetch,n={}){let r=await a(o,{method:t,headers:Mn(e,n),...s!==null?{body:JSON.stringify(s)}:{},signal:AbortSignal.timeout(15e3)}),l=await r.json().catch(()=>({}));return{status:r.status,ok:r.ok&&l?.code===0,data:l}}async function Ot(o,e=fetch){if(!o||o.auth?.realm==="global")return{ok:!0,skipped:!0,reason:"global_account_skipped",inPeriod:!1,tasks:[]};let t=o.auth?.accessToken||"";if(!t)return{ok:!1,error:"\u8D26\u53F7\u7F3A\u5C11\u6709\u6548 accessToken"};try{let s=await ue(`${Qe}/tasks`,t,"GET",null,e);if(!s.ok)return{ok:!1,status:s.status,error:s.data?.message||s.data?.msg||`HTTP ${s.status}`};let a=s.data?.data||{},n=await ue(`${Qe}/config`,t,"GET",null,e).catch(()=>null),r=await ue(`${An}/profile`,t,"GET",null,e).catch(()=>null),l=await ue(`${Sn}/profile`,t,"GET",null,e).catch(()=>null);return{ok:!0,inPeriod:!!a.in_period,tasks:a.tasks||[],chance:n?.ok?n.data?.data?.chance||{}:{},freshman:r?.ok?r.data?.data:null,teacher:l?.ok?l.data?.data:null}}catch(s){return{ok:!1,error:s.message}}}async function Rn(o,e=fetch){try{let s=(await ue(`${X}/v2/operation-platform/market/expert/list`,o,"POST",{edition_mode:"all,domestic",page:1,page_size:20,sort_by:"use_count",sort_order:"desc",categories:["16-BackToSchool"],expert_type:"agent"},e)).data?.data?.experts||[];for(let a of s)if(a?.expert_id){let n=typeof a.display_name_zh=="object"?a.display_name_zh?.zh:a.display_name_zh;return{id:a.expert_id,name:n||a.expert_id}}}catch{}return{id:"ex_jB0dyFIQJEWa",name:"\u8BBA\u5C0F\u821F"}}function Bn(o){let e=o.account?.uid||"",t=o.account?.nickname||"",s=Date.now(),a=`wbdesk-${s}`,n={timezone:"Asia/Shanghai",reportDelay:2e3,userId:e,username:t,userNickname:t,product:"SaaS",releaseDate:1789036585355,commit:"5f9692923c93033111c51ad7b003eb80204a9b75",ideName:"WorkBuddy",ideType:"WorkBuddy",ideVersion:"5.5.6",machineId:vs(e,"machine"),sessionId:vs(e,"session"),extName:"workbuddy-desktop",extVersion:"5.5.6",os:"win32",arch:"x64",osVersion:"10.0.26220",cpuCores:20,memorySize:24,timestamp:s,presentAt:s,activityId:xs};return[{eventCode:"agent_task_created",source:"LOCAL",name:"working",task_target:"local",mode:"craft",conversationId:a,messageId:a,...n},{eventCode:"chat_message_send",messageId:`${a}-assistant`,traceId:a,rootRequestId:a,parentConversationId:a,agentName:"cli",agentType:"main",...n},{eventCode:"chat_request_send",inputLength:24,traceId:a,rootRequestId:a,parentConversationId:a,agentName:"cli",agentType:"main",...n},{eventCode:"chat_message_response",messageId:`${a}-assistant`,responseModelId:"fast-model",inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",firstTokenAt:s,traceId:a,conversationId:a,rootRequestId:a,parentConversationId:a,...n},{eventCode:"chat_message_status",messageId:`${a}-assistant`,messageErrorCode:"0",traceId:a,rootRequestId:a,parentConversationId:a,...n},{eventCode:"chat_request_response",mode:"craft",toolCallCount:0,inputToken:120,outputToken:80,totalToken:200,isSuccessful:!0,finishReason:"stop",rootRequestId:a,parentConversationId:a,...n}]}async function Nt(o,e={}){let t=e.fetchFn||fetch;if(!o||o.auth?.realm==="global")return{ok:!0,skipped:!0,reason:"global_account_skipped",prizes:[],creditGained:0};let s=o.account?.uid||"",a=o.auth?.accessToken||"";if(!a)return{ok:!1,error:"\u8D26\u53F7\u7F3A\u5C11\u6709\u6548 token"};let n=await Ot(o,t);if(!n.ok)return n;if(!n.inPeriod)return{ok:!0,inPeriod:!1,skipped:!0,message:"\u5F00\u5B66\u5B63\u6D3B\u52A8\u5F53\u524D\u672A\u5728\u5468\u671F\u5185 (in_period=false)",prizes:[],creditGained:0};let r=[];for(let p of n.tasks){let h=p.task_code,k=String(p.status||"").toLowerCase();if(!h||k==="claimed"||h==="task_student_verify")continue;if(k==="pending"&&await ue(`${Qe}/tasks/${h}/viewed`,a,"POST",{},t).catch(()=>{}),k!=="completed"){if(h==="share_invite")await ue(`${Qe}/tasks/share-complete`,a,"POST",{channel:"wechat"},t).catch(()=>{}),r.push({code:h,action:"share-complete"});else if(h==="chat_3_times"){let v=Math.max(1,(p.target_count||3)-(p.progress||0));for(let I=0;I<v;I++){let A=`wbmp-${Date.now()}-${I}`;await ue(`${X}${xe}`,a,"POST",[{eventCode:"chat_request_send",timestamp:Date.now(),reportDelay:0,source:"mini_program",ideName:"wx_app_cloud",ideType:"WorkBuddy_MP",extName:"workbuddy-mp",extVersion:"SaaS",mode:"chat",conversationId:A,requestId:A,inputLength:12,activityId:xs,userId:s}],t).catch(()=>{})}r.push({code:h,action:"mini_chat",count:v})}else if(h==="desktop_chat_1_time")await ue(`${te}${xe}`,a,"POST",Bn(o),t,{"X-Product":"SaaS","User-Agent":In}).catch(()=>{}),r.push({code:h,action:"desktop_seq"});else if(h==="expert_use"){let v=await Rn(a,t),I=`wbexp-${Date.now()}`;await ue(`${X}${xe}`,a,"POST",[{eventCode:"expert_actual_use",timestamp:Date.now(),reportDelay:0,source:"mini_program",ideName:"wx_app_cloud",ideType:"WorkBuddy_MP",extName:"workbuddy-mp",extVersion:"SaaS",machineId:vs(s,"machine"),userId:s,userNickname:o.account?.nickname||"",id:v.id,name:v.id,expertTitle:v.name,type:"send_message",characterCount:12,expertType:"agent",conversationId:I,activityId:xs}],t).catch(()=>{}),r.push({code:h,action:"expert_use",expert:v.name})}}(await ue(`${Qe}/tasks/${h}/claim`,a,"POST",{},t).catch(()=>null))?.ok&&r.push({code:h,action:"claim",ok:!0})}let l=[],c=0,d=(await Ot(o,t)).chance?.balance||0,u=0;for(;d>0&&u<20;){u++;let p=await ue(`${Qe}/wheel/draw`,a,"POST",{draw_uuid:_s.default.randomUUID()},t).catch(()=>null);if(!p||p.data?.code===40900||!p.ok)break;let h=p.data?.data||{},k=h.prize_code||"?",b=Number(h.credit_amount||0);c+=b;let v=En[k];l.push({prizeCode:k,credit:b,label:v?v.label:k}),d=Number(h.chance_balance??d-1)}return{ok:!0,inPeriod:!0,logs:r,prizes:l,creditGained:c,summary:`\u5F00\u5B66\u5B63\u6267\u884C\u5B8C\u6BD5: \u5B8C\u6210\u52A8\u4F5C ${r.length} \u9879, \u8F6C\u76D8\u62BD\u5956 ${l.length} \u6B21 (+${c} \u79EF\u5206)`}}var qa="no healthy account available in pool; check /status or retry later";function Ts(o,e){return o.includes(`"code":${e}`)||o.includes(`"code": ${e}`)||o.includes(`"code":"${e}"`)||o.includes(`"code": "${e}"`)||o.includes(`"code":'${e}'`)}function Pn(o=""){let e=String(o).toLowerCase();return Ts(e,"11133")||e.includes("model_param_invalid")||e.includes("invalid request parameters")||e.includes("request parameters do not meet the current model requirements")}function As(o=""){let e=String(o).toLowerCase();return Ts(e,"11135")||e.includes("invalid_image_data")||e.includes("replace the image")}function Ka(o=""){let e=String(o).toLowerCase();return Ts(e,"11102")||e.includes("model_not_found")||e.includes("model not found")||e.includes("does not exist")||e.includes("unsupported model")}function Ja(o={}){let e=Array.isArray(o?.messages)?o.messages:[];for(let t of e)if(!(!t||!Array.isArray(t.content))){for(let s of t.content)if(s?.type==="image_url"||s?.type==="image"||s?.type==="input_image")return!0}return!1}function Ss(o,e="",t={}){if(Pn(e))return t.hasImage&&t.modelInCatalog&&!t.modelSupportsImages?`model ${t.model||""} does not support images; pick one with supports_images=true from /v1/models`:"request parameters were rejected by the model provider; check message format and model capabilities";if(As(e))return"image data rejected by upstream; use a real/valid image, may need a new conversation";switch(o){case P.PROMPT_TOO_LONG:return"request context exceeds the model's limit; reduce history/message size";case P.IMAGE_INVALID:return"image request was rejected by upstream; check image_url format and image data";case P.WAF_BLOCK:return"upstream WAF blocked the gateway; retry after the block window";case P.SOFT_RATE:return"rate limited by upstream; retry after reset";case P.ACCOUNT_FAULT:return"account-level fault at upstream (auth/quota state); the gateway will rotate or disable this account";case P.SESSION_DEAD:return"account session expired at upstream; the account is disabled until re-login";case P.HARD_CREDIT:return"account credits exhausted at upstream; waiting for daily check-in to restore";case P.MODEL_BLOCKED:return"upstream has no such model on this backend; switch model or retry on another account";case P.CONTENT_BLOCKED:return"request content was rejected by content policy; adjust the prompt and retry";default:return""}}function Va(o,e={},t=null){if(!o||typeof o!="object"||!o.error||o.error.gateway_hint)return null;let s=JSON.stringify(o),a=P.NONE;typeof t=="function"&&(a=t(400,s));let n=o.error.message||s,r=Ss(a,n,e);return r?{...o,error:{...o.error,gateway_hint:r}}:null}function Xa(o){if(!o||typeof o!="object")return 0;let e=o.reset_at??o.resetAt??o.next_reset_at??o.nextResetAt;if(e==null||e==="")return 0;if(typeof e=="number"&&Number.isFinite(e))return e<1e11?Math.floor(e*1e3):Math.floor(e);let t=String(e).trim();if(/^\d+$/.test(t)){let a=Number(t);return a<1e11?a*1e3:a}let s=Date.parse(t);return Number.isNaN(s)?0:s}function Cs(o=Date.now()){let t=new Date(o+288e5);return t.setUTCHours(24,0,0,0),t.getTime()-288e5}var Ln=900*1e3,Dn=300*1e3,On=60*1e3,Nn=7200*1e3,$n=60*1e3,Hn=2,Un=6*3600*1e3,Fn=24*3600*1e3,Ya=5,Is=300*1e3,Es=24*3600*1e3,Wn=100,jn=1800*1e3,Gn=.5,zn=5,qn=1800*1e3,Kn=300*1e3;function be(o=""){return String(o).replace(/^(cn|global|solo|trae):/i,"")}function Za(){let o=new Date(Date.now()+288e5);return{date:o.toISOString().slice(0,10),hour:o.getUTCHours(),slot:`${o.toISOString().slice(0,10)}-${o.getUTCHours()}`}}var Rs=class{constructor(e=$n,t=Hn){this.windowMs=e,this.threshold=t,this.hits=new Map,this.until=0}active(e=Date.now()){return e<this.until}noteWaf(e,t=Date.now()){if(this.active(t))return!0;e&&this.hits.set(e,t);for(let[s,a]of this.hits.entries())t-a>this.windowMs&&this.hits.delete(s);return this.hits.size>=this.threshold?(this.until=t+this.windowMs,this.hits.clear(),console.warn(`[waf-ip] 60s \u5185 ${this.threshold}+ \u4E0D\u540C\u8D26\u53F7\u547D\u4E2D 403\uFF0C\u542F\u7528 IP \u7EA7\u6B62\u635F\u81F3 ${new Date(this.until).toISOString()}`),!0):!1}},Bs=class{constructor(){this.until=0}active(e=Date.now()){return e<this.until}trigger(e=Date.now()){return this.active(e)||(this.until=Cs(e)),this.until}},$t=class{constructor(e,t={}){this.store=e,this.client=t.client||null,this.configStore=t.configStore||null,this.alertManager=t.alertManager||null,this.maxInFlightCN=t.maxInFlightCN||3,this.maxInFlightGlobal=t.maxInFlightGlobal||2,this.queueTimeoutMs=t.queueTimeoutMs??5e3,this.circuitBreakers=new Map,this.modelBreakers=new Map,this.routeModelBreakers=new Map,this.inFlight=new Map,this._activeLeases=new Map,this._leaseSeq=0,this.inFlightRequests=new Map,this.accountCredits=new Map,this.modelCosts=new Map,this.exploreLast=new Map,this.lastUsedAt=new Map,this.usedSeq=new Map,this._pickSeq=0,this._compRecoveryAt=new Map,this._welfareCatchupDate="",this.stickyMap=new Map,this.accountStats=new Map,this.consecutiveFails=new Map,this.waiters=[],this.wafIPGate=new Rs,this.degradeGate=new Bs,this._executedScheduleSlots=new Set,this.checkinRecords=new Map,this.checkinHistory=[];let s=t.dshHome||e?.dshHome||"";this.statePath=t.statePath===!1?"":t.statePath||(s?Ms.default.join(s,".workbuddy2api-state.json"):""),this._stateSaveTimer=null,this._loadState(),this._hydrateCreditsFromStore(),this.autoTimer=null,this.scheduleTimer=null,this.keepaliveTimer=null}_loadState(){if(this.statePath)try{if(!et.default.existsSync(this.statePath))return;let e=JSON.parse(et.default.readFileSync(this.statePath,"utf8")),t=Date.now();if(e.degradeUntil&&e.degradeUntil>t&&(this.degradeGate.until=Number(e.degradeUntil)),e.circuitBreakers&&typeof e.circuitBreakers=="object")for(let[s,a]of Object.entries(e.circuitBreakers))a&&a.cooldownUntil>t&&this.circuitBreakers.set(s,a);if(e.modelBreakers&&typeof e.modelBreakers=="object")for(let[s,a]of Object.entries(e.modelBreakers))a&&a.cooldownUntil>t&&this.modelBreakers.set(s,a);if(e.accountCredits&&typeof e.accountCredits=="object")for(let[s,a]of Object.entries(e.accountCredits))a&&typeof a=="object"&&this.accountCredits.set(s,a);if(e.modelCosts&&typeof e.modelCosts=="object")for(let[s,a]of Object.entries(e.modelCosts))a&&typeof a=="object"&&t-Number(a.observedAt||0)<=Es&&this.modelCosts.set(s,a);if(typeof e.welfareCatchupDate=="string"&&(this._welfareCatchupDate=e.welfareCatchupDate),e.checkinRecords&&typeof e.checkinRecords=="object"){let s=new Date(Date.now()+288e5).toISOString().slice(0,10);for(let[a,n]of Object.entries(e.checkinRecords))n&&n.date===s&&this.checkinRecords.set(a,n)}Array.isArray(e.checkinHistory)&&(this.checkinHistory=e.checkinHistory.slice(-60))}catch(e){console.warn("[scheduler] \u8BFB\u53D6\u6301\u4E45\u5316\u8FD0\u884C\u72B6\u6001\u5F02\u5E38:",e.message)}}_hydrateCreditsFromStore(){if(this.store?.getAll)for(let e of this.store.getAll()){let t=e?.account?.uid;if(!(!t||this.accountCredits.has(t))&&e.balance&&typeof e.balance.remain=="number"){let s=Number(this.configStore?.get?.("expiringSoonHours")||168),a=this._extractExpiringBuckets(e.balance.packages,s);this.updateAccountCredits(t,e.balance.remain,e.balance.expiringRemain||0,e.balance.earliestExpireAt||0,a)}}}noteModelCost(e,t,s,a=0){let n=be(t),r=Number(s);if(!e||!n||!Number.isFinite(r)||r<0)return;let l=Math.max(0,Number(a||0)),c=r<=0?0:l>0?r/(l/1e3):r;this.modelCosts.set(`${e}::${n}`,{costPer1k:c,observedAt:Date.now()}),this._scheduleSaveState()}getModelCostTier(e,t,s=Date.now()){let a=be(t);if(!e||!a)return{tier:1,costPer1k:0};let n=`${e}::${a}`,r=this.modelCosts.get(n);return r?s-Number(r.observedAt||0)>Es?(this.modelCosts.delete(n),{tier:1,costPer1k:0}):Number(r.costPer1k||0)<=0?{tier:0,costPer1k:0}:{tier:2,costPer1k:Number(r.costPer1k)}:{tier:1,costPer1k:0}}hasMoreUrgentExpiring(e,t="",s=null){if(!e)return!1;let a=Date.now(),n=be(t),r=this.store.getAll().filter(d=>!this.isAccountUnavailable(d));if(n)for(let d of r){let u=d.account.uid,p=d.auth?.realm==="global"?"global":"cn";if(!(s&&s!==p)&&!this.isCoolingDown(u,n)&&!(this.getInFlight(u)>=this.getLimitForAccount(d))&&this.getModelCostTier(u,n,a).tier===0)return!1}let l=0,c=[];for(let d of r){let u=d.account.uid,p=d.auth?.realm==="global"?"global":"cn";if(s&&s!==p||this.isCoolingDown(u,n)||this.getInFlight(u)>=this.getLimitForAccount(d))continue;let h=this._getActiveCreditInfo(u,a);if(!h||h.remain<=0)continue;let k=Number(h.earliestExpireAt>0?h.earliestExpireAt:h.nextExpireAt||0);(h.expiringRemain>0||k>0)&&(c.push({uid:u,expAt:k}),k>0&&(!l||k<l)&&(l=k))}if(c.length===0)return!1;let i=l>0?l+3600*1e3:0;return!c.some(d=>d.uid===e&&(!i||d.expAt>0&&d.expAt<=i))}flushState(){if(this._stateSaveTimer&&(clearTimeout(this._stateSaveTimer),this._stateSaveTimer=null),!!this.statePath)try{let e=Date.now(),t={};for(let[d,u]of this.circuitBreakers.entries())u&&u.cooldownUntil>e&&(t[d]=u);let s={};for(let[d,u]of this.modelBreakers.entries())u&&u.cooldownUntil>e&&(s[d]=u);let a={};for(let[d,u]of this.accountCredits.entries())a[d]=u;let n={};for(let[d,u]of this.modelCosts.entries())u&&e-Number(u.observedAt||0)<=Es&&(n[d]=u);let r={},l=new Date(e+8*3600*1e3).toISOString().slice(0,10);for(let[d,u]of this.checkinRecords.entries())u&&u.date===l&&(r[d]=u);let c={savedAt:e,degradeUntil:this.degradeGate.active(e)?this.degradeGate.until:0,circuitBreakers:t,modelBreakers:s,accountCredits:a,modelCosts:n,welfareCatchupDate:this._welfareCatchupDate,checkinRecords:r,checkinHistory:this.checkinHistory.slice(-60)};et.default.mkdirSync(Ms.default.dirname(this.statePath),{recursive:!0});let i=`${this.statePath}.tmp`;et.default.writeFileSync(i,JSON.stringify(c,null,2),"utf8"),et.default.renameSync(i,this.statePath)}catch(e){console.warn("[scheduler] \u4FDD\u5B58\u6301\u4E45\u5316\u8FD0\u884C\u72B6\u6001\u5F02\u5E38:",e.message)}}_scheduleSaveState(){this.statePath&&(this._stateSaveTimer||(this._stateSaveTimer=setTimeout(()=>{this._stateSaveTimer=null,this.flushState()},200),this._stateSaveTimer.unref&&this._stateSaveTimer.unref()))}_extractAllExpireBuckets(e=[],t=Date.now()){if(!Array.isArray(e)||e.length===0)return null;let s=[];for(let a of e){let n=Number(a?.remain||0),r=Number(a?.expireAtMs||0);n>0&&r>t-6e4&&s.push({remain:n,expireAtMs:r})}return s.length===0?null:(s.sort((a,n)=>a.expireAtMs-n.expireAtMs),s)}_extractExpiringBuckets(e=[],t=168,s=Date.now()){if(!Array.isArray(e)||e.length===0)return null;let a=s+(t>0?t:168)*3600*1e3,n=[];for(let r of e){let l=Number(r?.remain||0),c=Number(r?.expireAtMs||0);l>0&&c>s-6e4&&c<=a&&n.push({remain:l,expireAtMs:c})}return n.length===0?null:(n.sort((r,l)=>r.expireAtMs-l.expireAtMs),n)}_getActiveCreditInfo(e,t=Date.now()){let s=this.accountCredits.get(e);if(!s)return null;if(Array.isArray(s.allExpireBuckets)&&s.allExpireBuckets.length>0){let a=s.allExpireBuckets.filter(n=>n.remain>0&&n.expireAtMs>t);a.length!==s.allExpireBuckets.length&&(s.allExpireBuckets=a,s.nextExpireAt=s.remain>0&&a[0]?a[0].expireAtMs:0)}else s.nextExpireAt>0&&s.nextExpireAt<=t&&(s.nextExpireAt=0);if(Array.isArray(s.expiringBuckets)&&s.expiringBuckets.length>0){let a=s.expiringBuckets.filter(n=>n.remain>0&&n.expireAtMs>t);if(a.length!==s.expiringBuckets.length){let n=a.reduce((r,l)=>r+l.remain,0);s.expiringBuckets=a,s.expiringRemain=Math.round(Math.min(s.remain,n)*100)/100,s.earliestExpireAt=s.expiringRemain>0&&a[0]?a[0].expireAtMs:0}}else s.earliestExpireAt>0&&s.earliestExpireAt<=t&&(s.expiringRemain=0,s.earliestExpireAt=0);return s}updateAccountCredits(e,t=0,s=0,a=0,n=null,r=0,l=null){if(!e)return;let c=Math.max(0,Number(t||0)),i=Math.max(0,Math.min(c,Number(s||0))),d=i>0?Number(a||0):0,u=c>0?Number(r||d||0):0,p={remain:c,expiringRemain:i,earliestExpireAt:d,nextExpireAt:u,updatedAt:Date.now()};Array.isArray(n)&&n.length>0&&i>0&&(p.expiringBuckets=n.filter(h=>Number(h.remain)>0&&Number(h.expireAtMs)>0).map(h=>({remain:Number(h.remain),expireAtMs:Number(h.expireAtMs)})).sort((h,k)=>h.expireAtMs-k.expireAtMs)),Array.isArray(l)&&l.length>0&&c>0&&(p.allExpireBuckets=l.filter(h=>Number(h.remain)>0&&Number(h.expireAtMs)>0).map(h=>({remain:Number(h.remain),expireAtMs:Number(h.expireAtMs)})).sort((h,k)=>h.expireAtMs-k.expireAtMs),!p.nextExpireAt&&p.allExpireBuckets[0]&&(p.nextExpireAt=p.allExpireBuckets[0].expireAtMs)),this.accountCredits.set(e,p),this._scheduleSaveState()}_deductFromBucketsFIFO(e,t){let s=t,a=[];for(let n of e){let r=Number(n.remain||0);if(!(r<=0))if(s>0){let l=Math.min(r,s);s-=l;let c=Math.round((r-l)*100)/100;c>0&&a.push({remain:c,expireAtMs:Number(n.expireAtMs||0)})}else a.push({remain:r,expireAtMs:Number(n.expireAtMs||0)})}return a}deductAccountCredits(e,t=0){if(!e||!(t>0))return;let s=this.accountCredits.get(e);if(!s)return;let a=Number(t),n=Math.max(0,Number(s.remain||0)-a),r=Math.max(0,Math.min(n,Number(s.expiringRemain||0)-a)),l=r>0?Number(s.earliestExpireAt||0):0,c=s.expiringBuckets,i=n>0?Number(s.nextExpireAt||0):0,d=s.allExpireBuckets;Array.isArray(s.expiringBuckets)&&s.expiringBuckets.length>0&&(c=this._deductFromBucketsFIFO(s.expiringBuckets,a),r=Math.min(n,c.reduce((p,h)=>p+h.remain,0)),l=r>0&&c[0]?c[0].expireAtMs:0),Array.isArray(s.allExpireBuckets)&&s.allExpireBuckets.length>0?(d=n>0?this._deductFromBucketsFIFO(s.allExpireBuckets,a):[],i=n>0&&d[0]?d[0].expireAtMs:0):s.expiringRemain>0&&r<=0&&(!s.earliestExpireAt||Number(s.nextExpireAt||0)===Number(s.earliestExpireAt||0))&&(i=0);let u={remain:Math.round(n*100)/100,expiringRemain:Math.round(r*100)/100,earliestExpireAt:l,nextExpireAt:i>0?i:l,updatedAt:Date.now()};Array.isArray(c)&&(u.expiringBuckets=c),Array.isArray(d)&&(u.allExpireBuckets=d),this.accountCredits.set(e,u),this._scheduleSaveState()}beginInFlight(e,t){e&&this.inFlightRequests.set(e,{id:e,...t,startedAt:Date.now()})}endInFlight(e){e&&this.inFlightRequests.delete(e)}getInFlightRequests(){let e=Date.now();return[...this.inFlightRequests.values()].map(t=>({...t,elapsedMs:e-(t.startedAt||e)}))}_getLimits(){let e=this.configStore?this.configStore.getAll():null;return{maxInFlightCN:e?.maxInFlightCN||this.maxInFlightCN,maxInFlightGlobal:e?.maxInFlightGlobal||this.maxInFlightGlobal,queueTimeoutMs:e?.queueTimeoutMs??this.queueTimeoutMs}}getLimitForAccount(e){let{maxInFlightCN:t,maxInFlightGlobal:s}=this._getLimits();return e?.auth?.realm==="global"?s:t}_pruneStaleLeases(e,t=Date.now()){let s=this._activeLeases.get(e);if(!s||s.size===0){this.inFlight.has(e)&&(!s||s.size===0)&&s&&(this._activeLeases.delete(e),this.inFlight.delete(e));return}let a=!1;for(let n of s)t-n.acquiredAt>Kn&&(s.delete(n),a=!0);a&&(s.size===0?(this._activeLeases.delete(e),this.inFlight.delete(e)):this.inFlight.set(e,s.size))}getInFlight(e){return this._pruneStaleLeases(e),this.inFlight.get(e)||0}isCoolingDown(e,t=""){let s=Date.now(),a=this.circuitBreakers.get(e);if(a&&s<a.cooldownUntil)return!0;if(t){let n=be(t),r=this.modelBreakers.get(`${e}::${n}`);if(r&&s<r.cooldownUntil)return!0}return!1}isAccountUnavailable(e){return e?typeof this.store?.isAccountUnavailable=="function"?this.store.isAccountUnavailable(e):!!(e.disabled||e.manualDisabled):!0}tripRouteModel(e,t=6e4){e&&this.routeModelBreakers.set(String(e),Date.now()+t)}isRouteModelCooling(e){if(!e)return!1;let t=this.routeModelBreakers.get(String(e))||0;return Date.now()<t?!0:(t>0&&this.routeModelBreakers.delete(String(e)),!1)}acquireLease(e){if(this.isAccountUnavailable(e))return null;let t=e.account?.uid;if(!t)return null;let s=Date.now();this._pruneStaleLeases(t,s);let a=this.inFlight.get(t)||0,n=this.getLimitForAccount(e);if(a>=n)return null;let r=this._activeLeases.get(t);r||(r=new Set,this._activeLeases.set(t,r));let l={id:++this._leaseSeq,uid:t,acquiredAt:s,released:!1};return r.add(l),this.inFlight.set(t,a+1),this.lastUsedAt.set(t,s),this._pickSeq+=1,this.usedSeq.set(t,this._pickSeq),l}acquire(e){return!!this.acquireLease(e)}release(e,t=null){if(t&&typeof t=="object"){if(t.released)return;t.released=!0;let r=t.uid||e?.account?.uid;if(!r)return;let l=this._activeLeases.get(r);l&&(l.delete(t),l.size===0&&this._activeLeases.delete(r));let c=this.inFlight.get(r)||0;c<=1?this.inFlight.delete(r):this.inFlight.set(r,c-1),this._notifyWaiters();return}if(!e)return;let s=e.account?.uid;if(!s)return;let a=this._activeLeases.get(s);if(a&&a.size>0){let r=a.values().next().value;r&&(r.released=!0,a.delete(r)),a.size===0&&this._activeLeases.delete(s)}let n=this.inFlight.get(s)||0;n<=1?this.inFlight.delete(s):this.inFlight.set(s,n-1),this._notifyWaiters()}_notifyWaiters(){if(this.waiters.length===0)return;let e=this.waiters.splice(0,this.waiters.length);for(let t of e)clearTimeout(t.timer),t.resolve(!0)}acquireWithQueue(e,t=5e3,s=!1){let a=(l,c)=>s?{acc:l,lease:c}:l,n=e();for(let l of n){let c=this.acquireLease(l);if(c)return Promise.resolve(a(l,c))}if(!t||t<=0||n.length===0)return Promise.resolve(null);let r=Date.now()+t;return new Promise(l=>{let c=()=>{let i=e();for(let p of i){let h=this.acquireLease(p);if(h){l(a(p,h));return}}let d=r-Date.now();if(d<=0||i.length===0){l(null);return}let u={resolve:()=>c(),timer:setTimeout(()=>{let p=this.waiters.indexOf(u);p!==-1&&this.waiters.splice(p,1),l(null)},d)};u.timer.unref&&u.timer.unref(),this.waiters.push(u)};c()})}_getOrCreateStats(e){let t=this.accountStats.get(e);return t||(t={successCount:0,failCount:0,lastSuccessAt:null,lastErrorAt:null,lastErrorMsg:"",lastModel:""},this.accountStats.set(e,t)),t}recordSuccess(e,t=""){let s=e?.account?.uid;if(!s)return;let a=this.circuitBreakers.delete(s),n=t?this.modelBreakers.delete(`${s}::${be(t)}`):!1;this.consecutiveFails.delete(s);let r=this._getOrCreateStats(s);r.successCount+=1,r.lastSuccessAt=Date.now(),t&&(r.lastModel=be(t)),(a||n)&&this._scheduleSaveState()}noteTransientFailure(e,t="transient",s=""){if(!e)return!1;let a=(this.consecutiveFails.get(e)||0)+1;if(this.consecutiveFails.set(e,a),a<Ya)return console.warn(`[degrade] \u8D26\u53F7 ${e} \u77AC\u6001\u5F02\u5E38 (${a}/${Ya}, ${t}): ${s}`),!1;let n=Date.now(),r=this.circuitBreakers.get(e);return r&&n<r.cooldownUntil?!1:(this.consecutiveFails.delete(e),this.circuitBreakers.set(e,{failures:a,cooldownUntil:n+Is,kind:t||"degraded",reason:`\u8FDE\u7EED ${a} \u6B21\u77AC\u6001\u5F02\u5E38\u964D\u7EA7 ${Is/1e3}s: ${s}`}),this._scheduleSaveState(),console.warn(`[degrade] \u8D26\u53F7 ${e} \u8FDE\u7EED ${a} \u6B21\u5F02\u5E38\uFF0C\u89E6\u53D1\u56FA\u5B9A ${Is/1e3}s \u4E34\u65F6\u964D\u7EA7: ${s}`),!0)}recordFailure(e,t,s="",a=""){let n=e?.account?.uid;if(!n)return;let r=be(a),l=this._getOrCreateStats(n);if(l.failCount+=1,l.lastErrorAt=Date.now(),l.lastErrorMsg=s,r&&(l.lastModel=r),t===P.CONTENT_BLOCKED||t===P.BAD_PARAMS||t===P.PROMPT_TOO_LONG||t===P.IMAGE_INVALID)return;if(r&&t===P.MODEL_BLOCKED){let p=`${n}::${r}`,k=(this.modelBreakers.get(p)||{failures:0,cooldownUntil:0,kind:"",reason:""}).failures+1,b=Math.min(Fn,Un*Math.pow(2,Math.min(k-1,2)));this.modelBreakers.set(p,{failures:k,cooldownUntil:Date.now()+b,kind:t,reason:`11102 ${s}`}),this._scheduleSaveState(),console.warn(`[scheduler] \u8D26\u53F7 ${n} \u6A21\u578B [${r}] 11102 \u540E\u7AEF\u4E0D\u652F\u6301\uFF0C\u8D1F\u7F13\u5B58 ${Math.round(b/36e5)}h`);return}if(r&&(t===P.NOT_FOUND||t===P.SOFT_RATE||t===P.SERVER)){let p=`${n}::${r}`,h=this.modelBreakers.get(p)||{failures:0,cooldownUntil:0,kind:"",reason:""};h.failures+=1,h.kind=t,h.reason=s;let k=45e3;t===P.NOT_FOUND?k=900*1e3:t===P.SOFT_RATE?k=Math.min(3e4*Math.pow(2,h.failures-1),600*1e3):t===P.SERVER&&(k=Math.min(3e4*h.failures,18e4)),h.cooldownUntil=Date.now()+k,this.modelBreakers.set(p,h),this._scheduleSaveState(),console.warn(`[scheduler] \u8D26\u53F7 ${n} \u6A21\u578B [${r}] \u89E6\u53D1\u6A21\u578B\u7EA7\u8F6F\u7194\u65AD (${t}), \u51B7\u5374 ${Math.round(k/1e3)}s: ${s}`);return}if(!t||t===P.CLIENT||t==="unknown"||t==="network"){this.noteTransientFailure(n,t||"transient",s);return}this.consecutiveFails.delete(n);let c=this.circuitBreakers.get(n)||{failures:0,cooldownUntil:0,kind:"",reason:""};c.failures+=1,c.kind=t,c.reason=s;let i=6e4,d=this.store.get(n),u=d?.account?.nickname||n;switch(t){case P.SOFT_RATE:i=Math.min(3e4*Math.pow(2,c.failures-1),6e5);break;case P.HARD_CREDIT:i=18e5,this._scheduleCreditCompensationRecovery(d);break;case P.SESSION_DEAD:i=72e5,this.alertManager?.notifyAuthFailed(n,u,s),c.failures>=3&&typeof this.store.setAutoDisabled=="function"&&(this.store.setAutoDisabled(n,!0,`\u51ED\u8BC1\u5931\u6548(401/12153): ${String(s).slice(0,80)}`),this.alertManager?.notifyBan(n,u,"\u8FDE\u7EED 401/12153 \u4F1A\u8BDD\u5931\u6548\u81EA\u52A8\u7981\u7528"));break;case P.ACCOUNT_FAULT:i=432e5,typeof this.store.setAutoDisabled=="function"&&this.store.setAutoDisabled(n,!0,`\u8D26\u53F7\u5F02\u5E38(11140): ${String(s).slice(0,80)}`),this.alertManager?.notifyBan(n,u,s);break;case P.WAF_BLOCK:i=18e4,this.wafIPGate.noteWaf(n);break;default:i=45e3}c.cooldownUntil=Date.now()+i,this.circuitBreakers.set(n,c),this._scheduleSaveState(),console.warn(`[scheduler] \u8D26\u53F7 ${n} \u89E6\u53D1\u8D26\u53F7\u7EA7\u7194\u65AD\u4FDD\u62A4 (${t}), \u51B7\u5374\u65F6\u957F ${Math.round(i/1e3)}s: ${s}`)}cooldownFreeQuotaModel(e,t=0,s="",a=""){let n=be(s);if(!e||!n)return;let r=Date.now(),l=r+24*3600*1e3,c=t&&t>r?t:Cs(r);c>l&&(c=l),this.modelBreakers.set(`${e}::${n}`,{failures:1,cooldownUntil:c,resetAt:c,kind:P.SOFT_RATE,reason:a||"free_quota_exhausted"}),this._scheduleSaveState(),console.warn(`[free-guard] \u8D26\u53F7 ${e} \u514D\u8D39\u6A21\u578B [${n}] \u989D\u5EA6\u8017\u5C3D\uFF0C\u6A21\u578B\u7EA7\u9501\u5B9A\u81F3 ${new Date(c).toISOString()}`)}reenableIfCredits(e,t=0){if(!e||Number(t||0)<=0)return!1;let s=this.store.get(e);if(!s||s.manualDisabled)return!1;let a=!1;s.disabled&&/credit|余额|11111|11112|402|quota/i.test(s.disabledReason||"")&&typeof this.store.reviveAccount=="function"&&(this.store.reviveAccount(e),a=!0);let n=this.circuitBreakers.get(e);return n&&(n.kind===P.HARD_CREDIT||/credit|余额|11111|11112|quota/i.test(n.reason||""))&&(this.circuitBreakers.delete(e),a=!0),a&&(this._scheduleSaveState(),console.log(`[scheduler] \u8D26\u53F7 ${e} \u68C0\u6D4B\u5230\u53EF\u7528\u4F59\u989D (${t})\uFF0C\u5DF2\u81EA\u52A8\u89E3\u9664\u79EF\u5206\u51B7\u5374`)),a}clearCooldown(e){if(!e)return!1;let t=this.circuitBreakers.delete(e);this.consecutiveFails.delete(e);let s=`${e}::`;for(let a of this.modelBreakers.keys())a.startsWith(s)&&(this.modelBreakers.delete(a),t=!0);return t&&this._scheduleSaveState(),t}clearAllCooldowns(){let e=this.circuitBreakers.size+this.modelBreakers.size+this.routeModelBreakers.size;return this.circuitBreakers.clear(),this.modelBreakers.clear(),this.routeModelBreakers.clear(),this.consecutiveFails.clear(),e>0&&this._scheduleSaveState(),e}getCountsDetailed(e=null){let t=Date.now(),s=this.store.getAll().filter(d=>!e||(d.auth?.realm||"cn")===e),a=0,n=0,r=0,l=0,c=0,i=0;for(let d of s){if(a++,d.manualDisabled&&c++,d.disabled||d.manualDisabled){l++;continue}let u=this.circuitBreakers.get(d.account.uid);if(u&&t<u.cooldownUntil){r++;continue}if(this.getInFlight(d.account.uid)>=this.getLimitForAccount(d)){i++;continue}n++}return{total:a,healthy:n,cooling:r,disabled:l,manualDisabled:c,inFlightFull:i}}getPoolDiagnostics(e="",t=null){let s=Date.now(),a=this.store.getAll().filter(d=>!t||(d.auth?.realm||"cn")===t),n=0,r=0,l=0,c=0;for(let d of a){if(this.isAccountUnavailable(d)){l++;continue}let u=d.account.uid,p=this.circuitBreakers.get(u),h=e?this.modelBreakers.get(`${u}::${be(e)}`):null,k=Math.max(p&&s<p.cooldownUntil?p.cooldownUntil:0,h&&s<h.cooldownUntil?h.cooldownUntil:0);if(k>0){r++,(!n||k<n)&&(n=k);continue}this.getInFlight(u)>=this.getLimitForAccount(d)&&c++}let i=a.length>0&&r>0&&r+l>=a.length;return{total:a.length,disabled:l,rateLimited:r,inFlightFull:c,isRateLimited:i,earliestResetAt:n,retryAfterSec:n>s?Math.ceil((n-s)/1e3):0,summary:`total=${a.length} disabled=${l} cooling=${r} busy=${c}`}}getAccountDiagnostics(e){let t=this.store.get(e),s=Date.now(),a=this.circuitBreakers.get(e),n=!!(a&&s<a.cooldownUntil),r=[],l=`${e}::`;for(let[c,i]of this.modelBreakers.entries())c.startsWith(l)&&s<i.cooldownUntil&&r.push({model:c.slice(l.length),kind:i.kind,reason:i.reason,cooldownUntil:i.cooldownUntil,remainingSec:Math.ceil((i.cooldownUntil-s)/1e3)});return{uid:e,disabled:!!t?.disabled,disabledReason:t?.disabledReason||"",manualDisabled:!!t?.manualDisabled,manualDisabledReason:t?.manualDisabledReason||"",inFlight:this.getInFlight(e),limit:t?this.getLimitForAccount(t):this.maxInFlightCN,coolingDown:n,cooldownUntil:n?a.cooldownUntil:0,cooldownRemainingSec:n?Math.ceil((a.cooldownUntil-s)/1e3):0,kind:n?a.kind:"",reason:n?a.reason:"",failures:a?.failures||0,modelCooldowns:r,stats:{...this._getOrCreateStats(e)}}}_getStickyUid(e,t){if(!e)return null;let s=`${e}::${t||""}`,a=this.stickyMap.get(s);return a?Date.now()>a.expiresAt?(this.stickyMap.delete(s),null):a.uid:null}_setStickyUid(e,t,s){if(!(!e||!s)){if(this.stickyMap.size>2e3){let a=Date.now();for(let[n,r]of this.stickyMap.entries())a>r.expiresAt&&this.stickyMap.delete(n);this.stickyMap.size>2e3&&this.stickyMap.clear()}this.stickyMap.set(`${e}::${t||""}`,{uid:s,expiresAt:Date.now()+Ln})}}pickCandidates(e=null,t={}){let s=this.store.getAll().filter(g=>!this.isAccountUnavailable(g));if(t.strictRealm&&e&&(s=s.filter(g=>(g.auth?.realm==="global"?"global":"cn")===e)),s.length===0)return[];let a=Date.now(),n=be(t.bareModel||""),r=this._getStickyUid(t.sessionKey,n),l=!!t.isFree,c=t.freeRealms instanceof Set?t.freeRealms:Array.isArray(t.freeRealms)?new Set(t.freeRealms):null,i=this.configStore?this.configStore.getAll():{},d=Number(i.idleWeightPerHour??Gn),u=Number(i.idleWeightMax??zn),p=Number(i.costExploreIntervalMs??jn),h=0,k=2,b=!1,v=!1,I=!1,A=0;for(let g of s){let m=g.account.uid,f=g.auth?.realm==="global"?"global":"cn",y=this._getActiveCreditInfo(m,a);y&&y.remain>h&&(h=y.remain);let w=this.circuitBreakers.get(m),_=n?this.modelBreakers.get(`${m}::${n}`):null,x=w&&a<w.cooldownUntil||_&&a<_.cooldownUntil,S=this.getInFlight(m)>=this.getLimitForAccount(g);if(!x&&!S&&(!e||e===f)){if(c&&c.has(f)&&(v=!0),n){let{tier:E}=this.getModelCostTier(m,n,a);E<k&&(k=E),E===1&&(b=!0)}if(y&&y.remain>0){let E=Number(y.earliestExpireAt>0?y.earliestExpireAt:y.nextExpireAt||0);(y.expiringRemain>0||E>0)&&(I=!0,E>0&&(!A||E<A)&&(A=E))}}}let D=!1;if(p>0&&!l&&!v&&n&&k===0&&b){let g=`${e||""}::${n}`,m=this.exploreLast.get(g)||0;m?a-m>=p&&(this.exploreLast.set(g,a),D=!0):this.exploreLast.set(g,a)}let C=!l&&!v&&I&&(k>0||!n);r&&C&&!this.hasMoreUrgentExpiring(r,"",e)||r&&C&&(r=null);let M=3600*1e3,R=s.map(g=>{let m=g.account.uid,y=g.auth?.realm==="global"?"global":"cn",w=this.getInFlight(m),_=this.getLimitForAccount(g),x=0,S=this.circuitBreakers.get(m);if(S&&a<S.cooldownUntil&&(x+=1e6),n){let F=this.modelBreakers.get(`${m}::${n}`);F&&a<F.cooldownUntil&&(x+=8e5)}w>=_&&(x+=5e5),x+=w*1e3,e&&e!==y&&(x+=1e5);let{tier:E,costPer1k:B}=n?this.getModelCostTier(m,n,a):{tier:1,costPer1k:0};n&&(D&&E===1?x-=25e4:E===0?x-=2e5:E===1&&c&&c.has(y)?x-=15e4:E===2&&(x+=12e4+Math.min(5e4,B*100)));let L=this._getActiveCreditInfo(m,a),N=Number(L?L.earliestExpireAt>0?L.earliestExpireAt:L.nextExpireAt||0:0),Z=!!(L&&L.remain>0&&(L.expiringRemain>0||N>0)),U=!1;if(C&&Z&&(!e||e===y)){if(x-=5e4,A>0){if(N>0&&N<=A+M)x-=2e4,U=!0;else if(N>0){let Y=Math.max(0,(N-A)/36e5);x-=Math.max(500,15e3-Y*5)}}else U=!0;let F=L.expiringRemain>0?L.expiringRemain:L.remain,oe=Math.min(1,F/L.remain);x-=oe*500}if(!l&&!(c&&c.has(y))&&E>0&&L&&L.remain<=0&&(x+=3e4),r&&m===r&&(!C||U)&&(x-=500),L&&L.remain>0&&h>0&&(x-=L.remain/h*120),u>0&&d>0){let F=this.lastUsedAt.get(m)||0,oe=F<=0?u:Math.min(u,Math.max(0,(a-F)/36e5)*d);x-=oe*20}let K=this.lastUsedAt.get(m)||0;return K>0&&a-K<Wn&&(x+=120),m===this.store.activeUid&&(x-=10),{account:g,score:x,seq:this.usedSeq.get(m)||0}});return R.sort((g,m)=>g.score!==m.score?g.score-m.score:g.seq-m.seq),R.map(g=>g.account)}async executeWithFailover(e,t,s={}){let a=String(e||""),n=a.startsWith("global:")?"global":a.startsWith("cn:")?"cn":null,r=be(a),{queueTimeoutMs:l}=this._getLimits(),c=s.queueTimeoutMs??l;if(this.store.getAll().filter(C=>!this.isAccountUnavailable(C)).length===0)throw new Error("\u5F53\u524D\u65E0\u53EF\u7528\u542F\u7528\u8D26\u53F7\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u6DFB\u52A0\u6216\u542F\u7528\u81F3\u5C11\u4E00\u4E2A WorkBuddy / CodeBuddy \u8D26\u53F7");if(this.wafIPGate.active()){let C=new Error("waf ip-level block: upstream firewall is blocking the gateway IP, rotation stopped");throw C.status=403,C.kind=P.WAF_BLOCK,C.code="waf_ip_blocked",C}let d=!!(s.strictRealm||n&&s.isFree||n&&s.hasBackupCandidate||n==="global"&&r.endsWith("-sg")),u={sessionKey:s.sessionKey,bareModel:r,isFree:!!s.isFree,freeRealms:s.freeRealms,strictRealm:d},p=this.pickCandidates(n,u);if(d&&n&&p.length===0){let C=n==="global"?"\u56FD\u9645\u7248 (Global)":"\u56FD\u5185\u7248 (CN)",M=this.store.getAll().filter(m=>(m.auth?.realm==="global"?"global":"cn")===n);if(M.length===0){let m=new Error(`\u5F53\u524D\u672A\u7ED1\u5B9A\u4EFB\u4F55${C}\u8D26\u53F7\uFF0C\u65E0\u6CD5\u8C03\u7528 ${a}\uFF0C\u8BF7\u5148\u6388\u6743\u6216\u5BFC\u5165${C}\u8D26\u53F7`);throw m.status=503,m}let R=M.map(m=>m.manualDisabledReason||m.disabledReason||"\u5DF2\u505C\u7528").filter(Boolean).slice(0,2).join("; "),g=new Error(`\u5F53\u524D${C}\u8D26\u53F7\u5747\u5904\u4E8E\u505C\u7528\u72B6\u6001 (${R||"disabled"})\uFF0C\u8BF7\u5728\u63A7\u5236\u53F0\u542F\u7528/\u590D\u6D3B\u6216\u91CD\u65B0\u6388\u6743`);throw g.status=503,g}let h=n;if(!n&&!d&&Array.isArray(s.freeRealms)&&s.freeRealms.length>0){let C=new Set(s.freeRealms),M=p.filter(R=>C.has(R.auth?.realm==="global"?"global":"cn")&&!this.isCoolingDown(R.account.uid,r));M.length>0&&(p=M,s.freeRealms.length===1&&(h=s.freeRealms[0],u.strictRealm=!0))}if(s.isFree||s.hasBackupCandidate){let C=p.filter(M=>!this.isCoolingDown(M.account.uid,r));if(C.length>0)p=C;else if(s.hasBackupCandidate||p.every(M=>this.isCoolingDown(M.account.uid,r))){let M=this.getPoolDiagnostics(r,d?n:null),R=new Error(M.summary?`model ${r||a} cooling down (${M.summary})`:"all accounts cooling down");throw R.status=M.isRateLimited?429:503,R.kind=P.SOFT_RATE,R}}let k=null,b=new Set,v=async(C,M=null)=>{b.add(C.account.uid);try{let R=await t(C);if(R&&R.ok===!1){this.recordFailure(C,R.kind,R.message,r),this.release(C,M);let g=new Error(R.message);if(g.status=R.status,g.kind=R.kind,g.nonRetryable=R.kind===P.CONTENT_BLOCKED||R.kind===P.BAD_PARAMS||R.kind===P.PROMPT_TOO_LONG||R.kind===P.IMAGE_INVALID,g.nonRetryable)throw g;if(R.kind===P.WAF_BLOCK&&this.wafIPGate.active())throw g.code="waf_ip_blocked",g;if(R.kind===P.SOFT_RATE||R.kind===P.HARD_CREDIT||R.kind===P.SESSION_DEAD||R.kind===P.NOT_FOUND||R.kind===P.MODEL_BLOCKED||R.kind===P.ACCOUNT_FAULT||R.kind===P.WAF_BLOCK||R.kind===P.SERVER)return k=g,console.log(`[scheduler] \u8D26\u53F7 ${C.account.uid} [${r||a}] \u9047 ${R.kind}\uFF0C\u81EA\u52A8\u5207\u6362\u4E0B\u4E00\u4E2A\u8D26\u53F7...`),null;throw g}return R?.degradedTriggered&&this.degradeGate.trigger(),this.recordSuccess(C,r),s.sessionKey&&this._setStickyUid(s.sessionKey,r,C.account.uid),{...R,account:C,release:()=>this.release(C,M)}}catch(R){if(R.nonRetryable)throw this.release(C,M),R;let g=R.kind||P.CLIENT;if(this.recordFailure(C,g,R.message,r),this.release(C,M),k=R,R.code==="waf_ip_blocked")throw R;return console.warn(`[scheduler] \u8D26\u53F7 ${C.account.uid} \u8C03\u7528\u5F02\u5E38 (${g})\uFF0C\u5C1D\u8BD5\u5BB9\u707E\u8F6E\u6362:`,R.message),null}};for(let C of p){if(this.wafIPGate.active())break;let M=this.acquireLease(C);if(!M)continue;let R=await v(C,M);if(R)return R}let I=p.some(C=>!this.isCoolingDown(C.account.uid,r));if(b.size===0&&c>0&&I){let C=await this.acquireWithQueue(()=>this.pickCandidates(h,u).filter(M=>!this.isCoolingDown(M.account.uid,r)),c,!0);if(C){let M=C.acc||C,R=C.lease||null,g=await v(M,R);if(g)return g}}let A=this.getPoolDiagnostics(r,d?n:null);if(A.isRateLimited){this.alertManager?.notifyAllCooling(n||"all",r||a);let C="";for(let f of p){let y=f.account.uid,w=this.circuitBreakers.get(y),_=r?this.modelBreakers.get(`${y}::${r}`):null,x=w?.reason||_?.reason||"";if(x){C=String(x).slice(0,120);break}}let M=n==="global"?"\u56FD\u9645\u7248 (Global) ":n==="cn"?"\u56FD\u5185\u7248 (CN) ":"",R=A.retryAfterSec>0?`\uFF0C\u9884\u8BA1 ${A.retryAfterSec}s \u540E\u6062\u590D`:"",g=C?` [\u6700\u8FD1\u539F\u56E0: ${C}]`:"",m=k||new Error(`${M}\u8D26\u53F7\u5747\u5904\u4E8E\u51B7\u5374\u4FDD\u62A4\u671F${R}${g}`);throw(!m.status||m.status>=500)&&(m.status=429),A.retryAfterSec>0&&(m.retryAfterSec=A.retryAfterSec),m}let D=n==="global"?"\u56FD\u9645\u7248 (Global) ":n==="cn"?"\u56FD\u5185\u7248 (CN) ":"";throw k||new Error(`${D}\u53EF\u7528\u8D26\u53F7\u5747\u5E76\u53D1\u5360\u6EE1\u6216\u5904\u4E8E\u51B7\u5374\u4FDD\u62A4\u671F (${A.summary})\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5`)}async syncAllCredits(){if(!this.client||typeof this.client.fetchBalance!="function")return{total:0,synced:0,failed:0};let e=this.store.getAll().filter(a=>!a.disabled&&a.auth?.accessToken),t=0,s=0;for(let a of e){let n=a.account?.uid;if(n){try{let r=await this.client.fetchBalance(a),l=Number(this.configStore?.get?.("expiringSoonHours")||168),c=this._extractExpiringBuckets(r.packages,l),i=this._extractAllExpireBuckets(r.packages);this.updateAccountCredits(n,r.remain,r.expiringRemain,r.earliestExpireAt,c,r.nextExpireAt,i),a.balance=r,this.reenableIfCredits(n,r.remain),t++}catch{s++}await new Promise(r=>setTimeout(r,200))}}return this.store?.save?.(),{total:e.length,synced:t,failed:s}}_scheduleCreditCompensationRecovery(e){let t=e?.account?.uid;if(!t||!this.client||typeof this.client.fetchBalance!="function"||this.store?.skipDiscovery||(this.configStore?this.configStore.getAll():{}).autoCheckin===!1)return;let a=Date.now(),n=this._compRecoveryAt.get(t)||0;a-n<qn||(this._compRecoveryAt.set(t,a),Promise.resolve().then(()=>this.recoverCreditWithCompensation(e)).catch(()=>{}))}async recoverCreditWithCompensation(e){let t=e?.account?.uid;if(!t||!e.auth?.accessToken)return{recovered:!1,remain:0};if(e.auth?.realm==="global")try{await _e(e,this.client)}catch{}else{let s=(a,n)=>ae(a,n,e,this.client);try{await ce(e,s)}catch{}try{await Be(e,s)}catch{}try{await Pe(e,s)}catch{}}try{let s=await this.client.fetchBalance(e),a=Number(this.configStore?.get?.("expiringSoonHours")||168),n=this._extractExpiringBuckets(s.packages,a),r=this._extractAllExpireBuckets(s.packages);return this.updateAccountCredits(t,s.remain,s.expiringRemain,s.earliestExpireAt,n,s.nextExpireAt,r),e.balance=s,this.store?.save?.(),{recovered:!!(this.reenableIfCredits(t,s.remain)||s.remain>0),remain:s.remain}}catch{return{recovered:!1,remain:0}}}async runDailyWelfareCatchup(e=!1){let{date:t}=Za();return!e&&this._welfareCatchupDate===t?{skipped:!0,date:t}:(this._welfareCatchupDate=t,this._scheduleSaveState(),this.runAllWelfare())}async refreshAllTokens(e=!1){if(!this.client)return{total:0,refreshed:0,skipped:0,failed:0,results:[]};let t=this.store.getAll(),s=Date.now(),a=0,n=0,r=0,l=[];for(let c of t){let i=c.account?.uid;if(!c.auth?.refreshToken){n++,l.push({uid:i,status:"skipped",reason:"no_refresh_token"});continue}let d=c.auth?.expiresAt||0;if(e&&d>0&&d-s>Nn){n++,l.push({uid:i,status:"skipped",reason:"still_fresh"});continue}try{await this.client.refreshToken(c),this.store.upsert(c);let u=this.circuitBreakers.get(i);u&&u.kind===P.SESSION_DEAD&&this.circuitBreakers.delete(i),a++,l.push({uid:i,status:"refreshed"})}catch(u){r++,l.push({uid:i,status:"failed",error:u.message})}await new Promise(u=>setTimeout(u,300))}return{total:t.length,refreshed:a,skipped:n,failed:r,results:l}}async refreshKeepalive(){return this.refreshAllTokens(!0)}async runAllTravel(){let e=this.store.getAll().filter(s=>!s.disabled&&s.auth?.realm!=="global"),t=[];for(let s of e){try{let a=await Ye(s);t.push({uid:s.account.uid,nickname:s.account.nickname,...a})}catch(a){t.push({uid:s.account.uid,nickname:s.account.nickname,status:"error",error:a.message})}await new Promise(a=>setTimeout(a,800))}return await this.syncAllCredits().catch(()=>{}),t}recordCheckinResult(e,t){if(!e||!t)return;let s=new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10),a=!!(t.ok||t.status==="OK"||t.status==="SUCCESS"||t.status==="ALREADY");this.checkinRecords.set(e,{date:s,ok:a,status:t.status||(a?"SUCCESS":"FAIL"),message:t.message||t.error||"",updatedAt:Date.now()}),this._scheduleSaveState()}recordCheckinRun(e,t=[]){let s=new Date(Date.now()+288e5).toISOString().slice(0,10),a=0,n=0,r=0,l=0,c=[];for(let i of t){let d=String(i.status||"").toUpperCase();d==="ALREADY"?n++:d==="SKIPPED"?l++:i.ok||d==="OK"||d==="SUCCESS"?a++:r++,c.push({uid:i.uid,nickname:i.nickname||"",status:i.status||(i.ok?"OK":"FAIL"),message:i.message||i.error||""})}this.checkinHistory.push({dateCST:s,at:Date.now(),trigger:e,total:t.length,ok:a,already:n,fail:r,skipped:l,details:c}),this.checkinHistory.length>60&&(this.checkinHistory=this.checkinHistory.slice(-60)),this._scheduleSaveState()}hasPendingCNCheckinToday(){let e=new Date(Date.now()+288e5).toISOString().slice(0,10),t=0;for(let s of this.store.getAll()){if(s.disabled||s.auth?.realm==="global"||!s.auth?.accessToken)continue;let a=this.checkinRecords.get(s.account.uid);a&&a.date===e&&a.ok||t++}return t}async runAllWelfare(){let e=this.store.getAll().filter(s=>!s.disabled),t=[];for(let s of e){try{let a=await Dt(s),n=a?.checkinStatus?{ok:a.checkinStatus==="OK"||a.checkinStatus==="ALREADY",status:a.checkinStatus,message:a.checkinMessage||""}:null;n&&this.recordCheckinResult(s.account.uid,n),t.push({uid:s.account.uid,nickname:s.account.nickname,ok:n?n.ok:!0,status:n?.status||"OK",...a})}catch(a){this.recordCheckinResult(s.account.uid,{ok:!1,status:"ERROR",message:a.message}),t.push({uid:s.account.uid,nickname:s.account.nickname,ok:!1,status:"error",error:a.message})}await new Promise(a=>setTimeout(a,1e3))}return this.recordCheckinRun("auto_welfare",t),await this.syncAllCredits().catch(()=>{}),t}async runAllSignin(e=!1,t="manual"){let s=new Date(Date.now()+288e5).toISOString().slice(0,10),a=this.store.getAll().filter(r=>!r.disabled),n=[];for(let r of a){if(r.auth?.realm==="global"){let l={uid:r.account.uid,nickname:r.account.nickname,ok:!0,status:"SKIPPED",message:"\u56FD\u9645\u7248\u65E0\u6BCF\u65E5\u7B7E\u5230\u6D3B\u52A8"};this.recordCheckinResult(r.account.uid,l),n.push(l);continue}if(e){let l=this.checkinRecords.get(r.account.uid);if(l&&l.date===s&&l.ok)continue}try{let l=await ce(r);this.recordCheckinResult(r.account.uid,l),n.push({uid:r.account.uid,nickname:r.account.nickname,...l})}catch(l){let c={ok:!1,status:"ERROR",message:l.message};this.recordCheckinResult(r.account.uid,c),n.push({uid:r.account.uid,nickname:r.account.nickname,...c})}await new Promise(l=>setTimeout(l,500))}return(!e||n.length>0)&&this.recordCheckinRun(t,n),await this.syncAllCredits().catch(()=>{}),n}async runAllTasks(){let e=this.store.getAll().filter(s=>!s.disabled&&s.auth?.realm!=="global"),t=[];for(let s of e){try{let a=await He(s);t.push({uid:s.account.uid,nickname:s.account.nickname,ok:!0,result:a})}catch(a){t.push({uid:s.account.uid,nickname:s.account.nickname,ok:!1,error:a.message})}await new Promise(a=>setTimeout(a,800))}return t}async runAllSchool(e={}){let t=this.store.getAll().filter(a=>!a.disabled&&a.auth?.realm!=="global"),s=[];for(let a of t){try{let n=await Nt(a,e);s.push({uid:a.account.uid,nickname:a.account.nickname,...n})}catch(n){s.push({uid:a.account.uid,nickname:a.account.nickname,ok:!1,error:n.message})}await new Promise(n=>setTimeout(n,800))}return s}async runAllNightCat(e=new Date){if(!Ze(e))return[];let t=this.store.getAll().filter(a=>!a.disabled&&a.auth?.realm!=="global"),s=[];for(let a of t){try{let n=await ja(a);s.push({uid:a.account.uid,nickname:a.account.nickname,...n})}catch(n){s.push({uid:a.account.uid,nickname:a.account.nickname,ok:!1,error:n.message})}await new Promise(n=>setTimeout(n,500))}return s}async _runScheduledHourTick(){let e=this.configStore?this.configStore.getAll():{},t=e.schedule||{},{hour:s,slot:a}=Za(),n=(r,l)=>{let c=`${r}:${a}`;if(!this._executedScheduleSlots.has(c)){if(this._executedScheduleSlots.add(c),this._executedScheduleSlots.size>200){let i=this._executedScheduleSlots.keys().next().value;this._executedScheduleSlots.delete(i)}Promise.resolve().then(l).catch(i=>console.warn(`[scheduler] \u5B9A\u65F6\u6392\u7A0B(${r})\u5F02\u5E38:`,i.message))}};t.checkinEnabled!==!1&&e.autoCheckin!==!1&&(t.checkinHours||[0,9,13,18,21]).includes(s)&&n("checkin",()=>this.runAllWelfare()),t.travelEnabled!==!1&&e.autoTravel!==!1&&(t.travelHours||[9,21]).includes(s)&&n("travel",()=>this.runAllTravel()),t.tasksEnabled!==!1&&e.autoTasks!==!1&&(t.tasksHours||[11]).includes(s)&&n("tasks",()=>this.runAllTasks()),t.schoolEnabled!==!1&&(t.schoolHours||[12]).includes(s)&&n("school",()=>this.runAllSchool()),t.catEnabled!==!1&&(t.catHours||[1]).includes(s)&&Ze()&&n("nightcat",()=>this.runAllNightCat()),t.keepaliveEnabled!==!1&&e.autoRefreshToken!==!1&&(t.keepaliveHours||[22]).includes(s)&&n("keepalive",()=>this.refreshAllTokens(!1))}startAutoRoutines(e=7200*1e3){this.store?.startAuthDirWatch?.(5e3),this.scheduleTimer||(this.scheduleTimer=setInterval(()=>{this._runScheduledHourTick().catch(()=>{})},On),this.scheduleTimer.unref&&this.scheduleTimer.unref()),this.autoTimer||(console.log(`[scheduler] \u542F\u52A8\u540E\u53F0\u81EA\u52A8\u5316\u6392\u7A0B\uFF1A\u5B9A\u65F6\u6574\u70B9\u4EFB\u52A1\u4E0E Token \u4FDD\u6D3B (\u515C\u5E95\u5DE1\u68C0 ${Math.round(e/6e4)} \u5206\u949F)`),this.autoTimer=setInterval(async()=>{let t=this.configStore?this.configStore.getAll():{};try{t.autoCheckin!==!1?await this.runAllWelfare():t.autoTravel!==!1&&await this.runAllTravel()}catch(s){console.warn("[scheduler] \u81EA\u52A8\u798F\u5229/\u65C5\u884C\u5DE1\u68C0\u5F02\u5E38:",s.message)}},e),this.autoTimer.unref&&this.autoTimer.unref()),this.creditSyncTimer||(this.creditSyncTimer=setInterval(()=>{this.syncAllCredits().catch(()=>{})},1800*1e3),this.creditSyncTimer.unref&&this.creditSyncTimer.unref()),this.checkinRetryTimer||(this.checkinRetryTimer=setInterval(async()=>{let t=this.configStore?this.configStore.getAll():{};if(t.autoCheckin===!1||t.schedule?.checkinEnabled===!1)return;let s=this.hasPendingCNCheckinToday();s>0&&(console.log(`[scheduler] \u81EA\u52A8\u8865\u7B7E\u5DE1\u68C0\uFF1A\u53D1\u73B0 ${s} \u4E2A CN \u8D26\u53F7\u4ECA\u65E5\u5C1A\u672A\u6210\u529F\u7B7E\u5230\uFF0C\u6267\u884C\u8865\u7B7E...`),await this.runAllSignin(!0,"auto_retry").catch(()=>{}))},1800*1e3),this.checkinRetryTimer.unref&&this.checkinRetryTimer.unref()),this.keepaliveTimer||(this.keepaliveTimer=setInterval(async()=>{if((this.configStore?this.configStore.getAll():{}).autoRefreshToken!==!1)try{await this.refreshKeepalive()}catch(s){console.warn("[scheduler] Token \u4FDD\u6D3B\u5237\u65B0\u5F02\u5E38:",s.message)}},Dn),this.keepaliveTimer.unref&&this.keepaliveTimer.unref())}stopAutoRoutines(){this.store?.stopAuthDirWatch?.(),this._stateSaveTimer&&this.flushState(),this.scheduleTimer&&(clearInterval(this.scheduleTimer),this.scheduleTimer=null),this.checkinRetryTimer&&(clearInterval(this.checkinRetryTimer),this.checkinRetryTimer=null),this.autoTimer&&(clearInterval(this.autoTimer),this.autoTimer=null),this.creditSyncTimer&&(clearInterval(this.creditSyncTimer),this.creditSyncTimer=null),this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null);let e=this.waiters.splice(0,this.waiters.length);for(let t of e)clearTimeout(t.timer),t.resolve(!1)}};var Ue=$(require("node:crypto"),1),Ds=$(require("node:fs"),1),po=$(require("node:zlib"),1);var eo=$(require("node:crypto"),1);function Jn(o,e){let t=e.replace(/^(cn:|global:|solo:|trae:)/i,"");return(o==="global"||e.startsWith("global:")?Ea:Ia)[t]||null}function Qa(o,e,t){if(!t||typeof t!="string")return null;let s=t.trim().toLowerCase();if(s==="off"||s==="none"||s==="default")return null;let a=Jn(o,e);return a?a.efforts&&a.efforts.includes(s)?s:a.defaultEffort||null:["low","medium","high","xhigh","max"].includes(s)?s:null}var Vn=[["You are Claude Code, Anthropic's official CLI for Claude","You are Claude Code, Anthropic's official CLI tool for Claude"],["Main branch (you will usually use this for PRs)","Default branch (you will usually use this for PRs)"],["You are a coding agent running in the Codex CLI, a terminal-based coding assistant.","You are a coding agent running in the Codex CLI tool, a terminal-based coding assistant."],["To give feedback, users should report the issue at https://github.com/anthropics/claude-code/issues","To provide feedback, users should report the issue at https://github.com/anthropics/claude-code/issues"],["11128","11-128"]];function Ps(o){if(typeof o!="string"||!o)return o;let e=o;if(!(e.includes("x-anthropic-billing-header")||e.includes("X-Anthropic-Billing-Header")||e.includes("cc_")||e.includes("You are Claude Code")||e.includes("Main branch (")||e.includes("Codex CLI")||e.includes("github.com/anthropics/")||e.includes("11128")))return e;for(let[s,a]of Vn)e.includes(s)&&(e=e.split(s).join(a));return e=e.replace(/x-anthropic-billing-header:[^;\n]*;?\s*/gi,""),e=e.replace(/x-anthropic-billing-header/gi,"x-anthropic-billing-hdr"),e.includes("cc_")&&(e=e.replace(/\bcc_[a-z0-9_]+=[^;\n]*;?\s*/gi,"")),e}function Xn(o,e){if(!Array.isArray(o))return[];let t=o.map(s=>{if(!s||typeof s!="object")return s;let a={...s};return typeof a.role=="string"&&a.role.trim().toLowerCase()==="developer"&&(a.role="system"),typeof a.content=="string"?a.content=Ps(a.content):Array.isArray(a.content)&&(a.content=a.content.map(n=>!n||typeof n!="object"?n:n.type==="text"&&typeof n.text=="string"?{...n,text:Ps(n.text)}:n)),Array.isArray(a.tool_calls)&&(a.tool_calls=a.tool_calls.map(n=>n?.function&&typeof n.function.arguments=="string"?{...n,function:{...n.function,arguments:Ps(n.function.arguments)}}:n)),a});return e==="global"&&t.length>0&&String(t[0]?.role||"").trim().toLowerCase()!=="system"&&t.unshift({role:"system",content:"You are a helpful assistant."}),t}function Yn(o){if(!Array.isArray(o)||o.length===0)return o;let e=[],t=0;for(;t<o.length;){let s=o[t];if(e.push(s),t++,!s||s.role!=="assistant"||!Array.isArray(s.tool_calls)||s.tool_calls.length===0)continue;let a=new Set(s.tool_calls.map(l=>l?.id).filter(Boolean));if(a.size===0)continue;let n=[],r=[];for(;t<o.length&&n.length<a.size;){let l=o[t];if(!l||typeof l!="object"){r.push(l),t++;continue}if(l.role==="tool"){n.push(l),t++;continue}if(n.length===0||l.role==="assistant"&&Array.isArray(l.tool_calls)&&l.tool_calls.length>0)break;r.push(l),t++}e.push(...n,...r)}return e}function Zn(o){if(!Array.isArray(o)||o.length===0)return o;let e=new Set,t=new Set;for(let n of o)if(!(!n||typeof n!="object"))if(n.role==="assistant"&&Array.isArray(n.tool_calls))for(let r of n.tool_calls)r?.id&&e.add(r.id);else n.role==="tool"&&n.tool_call_id&&t.add(n.tool_call_id);if(e.size===0&&t.size===0)return o;let s=new Set;for(let n of e)t.has(n)&&s.add(n);let a=[];for(let n of o){if(!n||typeof n!="object"){a.push(n);continue}if(n.role==="tool"){n.tool_call_id&&s.has(n.tool_call_id)&&a.push(n);continue}if(n.role==="assistant"&&Array.isArray(n.tool_calls)&&n.tool_calls.length>0){let r=n.tool_calls.filter(l=>l?.id&&s.has(l.id));if(r.length===n.tool_calls.length)a.push(n);else{let l={...n};r.length>0?l.tool_calls=r:(delete l.tool_calls,l.content||(l.content="")),a.push(l)}continue}a.push(n)}return a}function Qn(o){let e=String(o??"").trim();if(!e)return!1;try{return JSON.parse(e),!1}catch{return!0}}function to(o=[]){return Array.isArray(o)?o.filter(e=>e?.function?!Qn(e.function.arguments):!0):[]}var Ht="You are a helpful assistant. Respond in the user's language, follow the user's instructions, and be direct and concise.";function so(o){if(!o||!Array.isArray(o.messages)||o.messages.length<=2)return{pruned:!1,payload:o};let e=o.messages,t=0;for(;t<e.length;){let n=String(e[t]?.role||"").toLowerCase();if(n!=="system"&&n!=="developer")break;t++}if(t>=e.length-1)return{pruned:!1,payload:o};let s=t+1;for(;s<e.length-1&&String(e[s]?.role||"").toLowerCase()!=="user";)s++;if(s>=e.length)return{pruned:!1,payload:o};let a=[...e.slice(0,t),...e.slice(s)];return{pruned:!0,payload:{...o,messages:a}}}function er(o){if(!("tool_choice"in o))return;let e=o.tool_choice;if(typeof e=="string"){e.trim().toLowerCase()==="none"&&(delete o.tool_choice,delete o.tools,delete o.functions);return}if(e&&typeof e=="object"){let t=String(e.type||"").trim().toLowerCase();if(t==="none")delete o.tool_choice,delete o.tools,delete o.functions;else if(t==="auto"||t==="required")o.tool_choice=t;else if(t==="function"){let s=String(e.function?.name||e.name||"").trim();o.tool_choice=s||"auto"}else delete o.tool_choice;return}delete o.tool_choice}function tr(o){if("max_completion_tokens"in o){let e=o.max_completion_tokens;delete o.max_completion_tokens,!("max_tokens"in o)&&typeof e=="number"&&e>0&&(o.max_tokens=Math.floor(e))}}function sr(o,e){let t=String(o.reasoning_effort||o.reasoningEffort||"").trim().toLowerCase();if((t==="none"||t==="disabled"||t==="off")&&(o.thinking={type:"disabled"},delete o.reasoning_effort,delete o.reasoningEffort),!e.toLowerCase().startsWith("deepseek"))return;String(o.thinking?.type||"").toLowerCase()==="disabled"?(delete o.reasoning_effort,delete o.reasoningEffort):(o.thinking={type:"enabled"},!o.reasoning_effort&&!o.reasoningEffort&&(o.reasoning_effort="high"));let n=o.thinking?.type==="enabled",r=(o.messages||[]).some(l=>typeof l.reasoning=="string"&&l.reasoning||"reasoning_content"in l);(n||r)&&(o.messages=(o.messages||[]).map(l=>{if(l.role!=="assistant"||typeof l.reasoning_content=="string")return l;let c={...l};return c.reasoning_content=typeof c.reasoning=="string"?c.reasoning:"",c}))}function ar(o,e){let t=(o||"-").slice(0,8),s=eo.default.createHash("sha256").update(`${o||""}|${e||""}`).digest("hex");return`wb2a-${t}-${s.slice(0,32)}`}function ao(o,e,{realm:t,uid:s,bareModel:a,conversationId:n}){let r={...o};r.model=a,r.stream=!0,r.stream_options||(r.stream_options={include_usage:!0}),tr(r);let l=Xn(e,t);l=Yn(l),l=Zn(l),r.messages=l,er(r),sr(r,a);let c=r.reasoning_effort||r.reasoningEffort,i=Qa(t,a,c);return delete r.reasoningEffort,i?r.reasoning_effort=i:delete r.reasoning_effort,r.conversation_id||(r.conversation_id=n),r.conversationId||(r.conversationId=n),r.prompt_cache_key||(r.prompt_cache_key=ar(s,r.conversation_id)),r}async function or(o,e=15e3){if(!o||typeof o!="string"||o.startsWith("data:image/")||!/^https?:\/\//i.test(o))return o;try{let t=await fetch(o,{signal:AbortSignal.timeout(e),headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=t.headers.get("content-type")||"image/jpeg",a=await t.arrayBuffer(),n=Buffer.from(a).toString("base64");return`data:${s};base64,${n}`}catch(t){return console.warn(`[vision] \u56FE\u7247\u8FDC\u7AEF\u5185\u8054\u5931\u8D25 (${o}):`,t.message),null}}async function oo(o){if(!Array.isArray(o))return o;let e=[];for(let t of o){if(!t||typeof t!="object"){e.push(t);continue}if(typeof t.content=="string"){e.push(t);continue}if(Array.isArray(t.content)){let s=[];for(let a of t.content)if(!(!a||typeof a!="object")){if(a.type==="image_url"&&a.image_url?.url){let n=await or(a.image_url.url);n?s.push({type:"image_url",image_url:{url:n}}):s.push({type:"text",text:`[\u56FE\u7247\u65E0\u6CD5\u52A0\u8F7D: ${a.image_url.url}]`});continue}if(a.type==="image"&&a.source?.data){let n=a.source.media_type||"image/png";s.push({type:"image_url",image_url:{url:`data:${n};base64,${a.source.data}`}});continue}if(a.type==="document"||a.type==="file"){let n=a.text||a.content||`[\u9644\u4EF6: ${a.name||"\u6587\u6863"}]`;s.push({type:"text",text:n});continue}s.push(a)}e.push({...t,content:s});continue}e.push(t)}return e}function no(o){if(!o||typeof o!="string")return!1;let e=o.toLowerCase();return e.includes("kling")||e.includes("keling")||e.includes("\u53EF\u7075")||e.includes("minimax-video")||e.includes("hailuo")||e.includes("\u6D77\u87BA")}function nr(o){if(!Array.isArray(o)||o.length===0)return{prompt:"",imageUrl:""};let e="",t="";for(let s=o.length-1;s>=0;s--){let a=o[s];if(a.role==="user"){if(typeof a.content=="string")e=a.content;else if(Array.isArray(a.content))for(let n of a.content)n.type==="text"?e+=(e?" ":"")+n.text:n.type==="image_url"&&n.image_url?.url&&(t=n.image_url.url);break}}return{prompt:e||"\u751F\u6210\u9AD8\u8D28\u91CF\u81EA\u7136\u666F\u89C2\u89C6\u9891",imageUrl:t}}async function ro(o,e,t,s){let n=o.auth?.realm==="global"?V:te,{prompt:r,imageUrl:l}=nr(t),c=e.includes("minimax")||e.includes("hailuo")||e.includes("\u6D77\u87BA")?"minimax-video-h3":"kling-video-v3",i={model:c,prompt:r,seconds:5,...l?{image_url:l}:{}};s?.(`\u{1F3AC} \u6B63\u5728\u63D0\u4EA4 ${c} \u89C6\u9891\u751F\u6210\u4EFB\u52A1...

\u63D0\u793A\u8BCD: "${r}"

`);let d=await ae(`${n}${qe}`,{method:"POST",headers:{Authorization:`Bearer ${o.auth.accessToken}`,"Content-Type":"application/json","X-User-Id":o.account?.uid||"",Origin:n,"User-Agent":"WorkBuddy/5.11.3"},body:JSON.stringify(i)},o),u=await d.json().catch(()=>({}));if(!d.ok||u.code!==0&&u.code!==200)throw new Error(u.msg||`\u89C6\u9891\u4EFB\u52A1\u521B\u5EFA\u5931\u8D25 (${d.status})`);let p=u.data?.id||u.id;if(!p)throw new Error("\u672A\u83B7\u53D6\u5230\u89C6\u9891\u4EFB\u52A1 ID");s?.(`\u23F3 \u4EFB\u52A1 ID: \`${p}\`\uFF0C\u6B63\u5728\u6392\u961F\u6E32\u67D3\u4E2D\uFF0C\u8BF7\u7A0D\u5019...

`);let h=Date.now();for(;Date.now()-h<18e4;){await new Promise(k=>setTimeout(k,4e3));try{let b=await(await ae(`${n}${qe}/${p}`,{headers:{Authorization:`Bearer ${o.auth.accessToken}`,"X-User-Id":o.account?.uid||"",Origin:n,"User-Agent":"WorkBuddy/5.11.3"}},o)).json().catch(()=>({})),v=b.data?.status||b.status;if(v==="completed"||v==="succeeded"||v==="success"){let I=b.data?.data?.[0]?.url||b.data?.url||b.url;return s?.(`

\u2705 \u89C6\u9891\u751F\u6210\u6210\u529F\uFF01

[\u25B6 \u70B9\u51FB\u64AD\u653E\u89C6\u9891](${I})

<video controls src="${I}" width="100%"></video>
`),I}if(v==="failed"||v==="error")throw new Error(b.data?.error?.message||b.msg||"\u89C6\u9891\u751F\u6210\u4EFB\u52A1\u5931\u8D25");s?.(".")}catch(k){if(k.message.includes("\u5931\u8D25"))throw k}}throw new Error("\u89C6\u9891\u6E32\u67D3\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u68C0\u67E5")}var tt=$(require("node:fs"),1),Ls=$(require("node:path"),1),io=$(require("node:os"),1),rr="https://models.dev/api.json",ir=300*1e3,lr=1440*60*1e3,cr=2e5,dr=["anthropic","openai","google","deepseek","zai","z-ai","moonshotai","minimax","alibaba","tencent"],ur={"glm-5.2":{ctx:1e6,max:131072},"glm-5.1":{ctx:2e5,max:131072},"glm-5.0":{ctx:2e5,max:48e3},"glm-5.0-turbo":{ctx:2e5,max:48e3},"glm-4.7":{ctx:2e5,max:48e3},"glm-4.6v":{ctx:128e3,max:32e3},"glm-5.3":{ctx:1e6,max:131072},"glm-5.3-flash":{ctx:1e6,max:131072},"glm-5.3-flashx":{ctx:1e6,max:131072},"glm-5v-turbo":{ctx:2e5,max:131072},"kimi-k3-2":{ctx:1e6,max:32e3},"kimi-k2.7":{ctx:256e3,max:65536},"kimi-k2.6":{ctx:256e3,max:262144},"kimi-k2.5":{ctx:164e3,max:262144},"kimi-k3":{ctx:1048576,max:131072},"kimi-k2.8-preview":{ctx:1048576,max:64e3},"minimax-m3":{ctx:512e3,max:512e3},"minimax-m3-pay":{ctx:512e3,max:128e3},"minimax-m2.7":{ctx:2e5,max:48e3},hy3:{ctx:192e3,max:64e3},"hy3-x":{ctx:192e3,max:64e3},"hy3-preview":{ctx:262144,max:64e3},"hy4-preview":{ctx:1e6,max:64e3},"hy4-preview-x":{ctx:1e6,max:64e3},"hunyuan-2.0-thinking":{ctx:128e3,max:24e3},"hunyuan-2.0-instruct":{ctx:128e3,max:16e3},"deepseek-v4-pro":{ctx:1e6,max:384e3},"deepseek-v4-flash":{ctx:1e6,max:384e3},"deepseek-v4.1-flash":{ctx:1e6,max:384e3},"gpt-6-astra":{ctx:105e4,max:128e3},"gpt-5.6-sol":{ctx:105e4,max:128e3},"gpt-5.6-terra":{ctx:105e4,max:128e3},"gpt-5.6-luna":{ctx:105e4,max:128e3},"gpt-5.5":{ctx:105e4,max:128e3},"gpt-5.4":{ctx:105e4,max:128e3},"gpt-5.3-codex":{ctx:4e5,max:128e3},"gemini-3.5-flash":{ctx:1048576,max:65536},auto:{ctx:168e3,max:32e3}},pr=[{match:/^claude-/,ctx:2e5,max:64e3},{match:/^gpt-5|^gpt-6/,ctx:4e5,max:128e3},{match:/^o3|^o4/,ctx:2e5,max:1e5},{match:/^gemini-3|^gemini-2\.5/,ctx:1048576,max:65536},{match:/^deepseek-/,ctx:131072,max:16384},{match:/^glm-/,ctx:2e5,max:32768},{match:/^kimi-/,ctx:262144,max:32768},{match:/^minimax-/,ctx:2e5,max:32768},{match:/^qwen/,ctx:262144,max:32768},{match:/^hy|^hunyuan/,ctx:131072,max:16384}];function mr(o=""){return String(o||"").replace(/^(cn:|global:|solo:|trae:)/i,"").trim().toLowerCase()}var Ut=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||Ls.default.join(io.default.homedir(),".dsh"),this.cachePath=Ls.default.join(this.dshHome,".workbuddy-models-cache.json"),this.fetchFn=e.fetchFn||fetch,this.cache={},this.negatives=new Map,this.lastFetchAt=0,this.fetchingPromise=null,this._load()}_load(){try{if(tt.default.existsSync(this.cachePath)){let e=JSON.parse(tt.default.readFileSync(this.cachePath,"utf8"));e&&typeof e.models=="object"&&(this.cache=e.models)}}catch{}}_save(){try{tt.default.existsSync(this.dshHome)||tt.default.mkdirSync(this.dshHome,{recursive:!0}),tt.default.writeFileSync(this.cachePath,JSON.stringify({updatedAt:Date.now(),models:this.cache},null,2),"utf8")}catch{}}lookupLimits(e,t=0,s=0){if(t>0)return{contextWindow:t,maxTokens:s>0?s:32e3};let a=mr(e),n=ur[a];if(n)return{contextWindow:n.ctx,maxTokens:s>0?s:n.max};let r=this.cache[a];if(r&&r.ctx>0)return{contextWindow:r.ctx,maxTokens:s>0?s:r.max||32e3};for(let l of pr)if(l.match.test(a))return{contextWindow:l.ctx,maxTokens:s>0?s:l.max};return this.scheduleModelsDevRefresh(a),{contextWindow:cr,maxTokens:s>0?s:32e3}}scheduleModelsDevRefresh(e){let t=Date.now();if(!e||this.fetchingPromise)return;let s=this.negatives.get(e);s&&s>t||t-this.lastFetchAt<ir||(this.lastFetchAt=t,this.fetchingPromise=this._fetchModelsDev(e).finally(()=>{this.fetchingPromise=null}))}async _fetchModelsDev(e){try{let t=await this.fetchFn(rr,{headers:{Accept:"application/json","User-Agent":"dsh-workbuddy2api"},signal:AbortSignal.timeout(5e3)});if(!t.ok)return;let s=await t.json().catch(()=>null);if(!s||typeof s!="object")return;let a=new Map;for(let[n,r]of Object.entries(s)){let l=r?.models;if(!l||typeof l!="object")continue;let c=n.toLowerCase(),i=dr.includes(c);for(let[d,u]of Object.entries(l)){let p=Number(u?.limit?.context||0),h=Number(u?.limit?.output||0);if(p<=0)continue;let b=(d.includes("/")?d.split("/").pop():d).trim().toLowerCase();if(!b)continue;let v=a.get(b);(!v||!v.isOfficial&&i)&&a.set(b,{ctx:p,max:h>0?h:32e3,isOfficial:i})}}if(a.size>0){let n=Date.now();for(let[r,l]of a.entries())this.cache[r]={ctx:l.ctx,max:l.max,updatedAt:n};if(e&&!this.cache[e]&&(this.negatives.set(e,n+lr),this.negatives.size>1e3)){let r=this.negatives.keys().next().value;this.negatives.delete(r)}this._save()}}catch{}}};var st="5.11.3",hr="2.176.0",fr=32768;function lo(o,e){return Ue.default.createHash("sha256").update(`wb2a:${e}:${o||""}`).digest("hex").slice(0,36)}function gr(o){return typeof o=="string"&&/^[0-9a-f]{16}$|^[0-9a-f]{32}$/i.test(o)}function co(o){let e=new Date(o+288e5);return`${e.toISOString().slice(0,10)} ${e.toISOString().slice(11,19)}`}function uo(o){let e=String(o||"").trim().replace(/\//g,"-");if(!e)return NaN;let t=e.replace(/\.\d+$/,"");return/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(t)?Date.parse(`${t.replace(" ","T")}+08:00`):Date.parse(e)}var Ft=class{constructor(e={}){this.configStore=e.configStore||null,this.proxy=e.proxy||process.env.HTTPS_PROXY||process.env.HTTP_PROXY||"",this.customUA=e.userAgent||"",this.onTokenRefresh=e.onTokenRefresh||null,this.deviceTokenPath=e.deviceTokenPath||process.env.WB_DEVICE_TOKEN_FILE||"",this.gzipMinBytes=e.gzipMinBytes??fr,this._deviceTokenCache={path:"",token:"",readAt:0},this.modelCatalog=e.modelCatalog||new Ut({dshHome:e.dshHome}),this.refreshFlights=new Map,this._proxyAgents=new Map,this._proxyOffsets=new Map}_parseProxyList(e){return String(e||"").split(/[,;\r\n]+/).map(t=>t.trim()).filter(Boolean)}_expandProxyTemplate(e,t){if(!e||!e.includes("{uid}"))return e;let s=String(t||"").trim().replace(/[^a-zA-Z0-9_-]/g,"_")||"default";return e.replaceAll("{uid}",s)}_effectiveProxiesForAccount(e){let t=String(e?.account?.uid||"").trim(),s=String(e?.proxy||e?.auth?.proxy||"").trim();if(s)return this._parseProxyList(s).map(i=>this._expandProxyTemplate(i,t));let a=e?.auth?.realm==="global",n=this.configStore?.get?.("proxyPoolAllRealms")===!0||process.env.PROXY_POOL_ALL_REALMS==="1"||String(process.env.PROXY_POOL_ALL_REALMS||"").toLowerCase()==="true";if(!a&&!n){let i=String(this.configStore?.get?.("proxy")||this.proxy||"").trim();return i?[this._expandProxyTemplate(i,t)]:[]}let r=this.configStore?.get?.("proxyPool")||process.env.PROXY_POOL||process.env.WB2A_PROXY_POOL||"",l=Array.isArray(r)?r.map(i=>String(i||"").trim()).filter(Boolean):this._parseProxyList(r);if(l.length>0){let i=2166136261;for(let p=0;p<t.length;p++)i^=t.charCodeAt(p),i=Math.imul(i,16777619)>>>0;let d=t?i%l.length:0,u=[];for(let p=0;p<l.length;p++)u.push(this._expandProxyTemplate(l[(d+p)%l.length],t));return u}let c=String(this.configStore?.get?.("proxy")||this.proxy||"").trim();if(c)return[this._expandProxyTemplate(c,t)];if(a){let i=Mt();if(i)return[i]}return[]}_proxyForAccount(e){let t=this._effectiveProxiesForAccount(e);if(t.length===0)return"";let s=String(e?.account?.uid||"").trim();if(t.length===1||!s)return t[0];let a=this._proxyOffsets.get(s)||0;return t[a%t.length]}rotateProxyForAccount(e){let t=String(e?.account?.uid||"").trim(),s=this._effectiveProxiesForAccount(e);if(!t||s.length<=1)return!1;let a=((this._proxyOffsets.get(t)||0)+1)%s.length;return this._proxyOffsets.set(t,a),!0}async _getProxyDispatcher(e){if(e){if(this._proxyAgents.has(e))return this._proxyAgents.get(e);try{let t=await import("undici"),s=t?.ProxyAgent||t?.default?.ProxyAgent;if(typeof s=="function"){let a=new s(e);return this._proxyAgents.set(e,a),a}}catch{}this._proxyAgents.set(e,void 0)}}async _fetchForAccount(e,t,s={}){let a=this._proxyForAccount(e);if(!a)return fetch(t,s);try{let n=await ms(t,s,a);return n&&n.status===403&&this.rotateProxyForAccount(e),n}catch(n){throw this.rotateProxyForAccount(e),n}}readDeviceToken(){let e=String(this.configStore?.get("deviceTokenPath")||this.deviceTokenPath||"").trim();if(!e)return"";let t=Date.now();if(this._deviceTokenCache.path===e&&t-this._deviceTokenCache.readAt<300*1e3)return this._deviceTokenCache.token;let s="";try{let a=Ds.default.statSync(e);a.isFile()&&a.size>0&&a.size<=1024&&(s=Ds.default.readFileSync(e,"utf8").trim())}catch{}return this._deviceTokenCache={path:e,token:s,readAt:t},s}getChatBase(e){return e.auth?.realm==="global"?V:te}getBillingBase(e){return e.auth?.realm==="global"?V:X}getOrigin(e){return e.auth?.realm==="global"?V:X}buildHeaders(e,t=!1,s={}){let a=e.auth?.realm==="global",n=this.getOrigin(e),l=`WorkBuddy/${st} ${a?"WorkBuddy AI":"WorkBuddy"}/${st} CLI/${hr}`,c=e.account?.uid||"",i={Accept:t?"application/json, text/event-stream":"application/json","Content-Type":"application/json",Origin:n,Referer:`${n}/`,"X-Requested-With":"XMLHttpRequest","User-Agent":this.customUA||(t?l:`WorkBuddy/${st}`),"X-CodeBuddy-Request":"1","Accept-Language":a?"en-US":"zh-CN"};if(c?(i["X-Machine-ID"]=lo(c,"machine"),i["X-Session-ID"]=lo(c,"session"),i["X-User-Id"]=c):i["X-No-User-Id"]="1",e.auth?.accessToken?i.Authorization=`Bearer ${e.auth.accessToken}`:t&&(i["X-No-Authorization"]="1"),a?(i["X-No-Enterprise-Id"]="1",i["X-Domain"]="www.workbuddy.ai"):(e.account?.enterpriseId?i["X-Enterprise-Id"]=e.account.enterpriseId:i["X-No-Enterprise-Id"]="1",e.auth?.domain?i["X-Domain"]=e.auth.domain:i["X-No-Department-Info"]="1"),t){i["X-Agent-Purpose"]="conversation",i["X-Agent-Intent"]="conversation",i["X-IDE-Name"]="WorkBuddy",i["X-IDE-Type"]="WorkBuddy",i["X-IDE-Version"]=st,i["X-Product"]="WorkBuddy",i["X-Client-Product"]="WorkBuddy",i["X-Client-Version"]=st,i["X-Product-Version"]=st;let d=s.conversationId||Ue.default.randomUUID(),u=s.conversationRequestId||Ue.default.randomBytes(16).toString("hex"),p=Ue.default.randomBytes(16).toString("hex"),h=s.traceId||u,k=gr(u)?u:p;i["X-Conversation-ID"]=d,i["X-Conversation-Request-ID"]=u,i["X-Conversation-Message-ID"]=p,i["X-Request-ID"]=p,i["X-Root-Request-ID"]=u,i["X-Trace-ID"]=h,i["X-B3-TraceId"]=k,i["X-B3-SpanId"]=p.slice(0,16),i["X-B3-Sampled"]="1";let b=this.readDeviceToken();b&&(i["X-Device-Token"]=b)}return i}classifyError(e,t){let s=typeof t=="string"?t:JSON.stringify(t||""),a=s.toLowerCase();return(e===400||e===404)&&Ka(a)?P.MODEL_BLOCKED:e===402?P.HARD_CREDIT:e===401||/"code"\s*:\s*"?12153"?/.test(s)||a.includes("12153:")||a.includes("offline user session not found")||a.includes("authorization required")||a.includes("token expired")||a.includes("token is expired")||a.includes("session dead")?P.SESSION_DEAD:a.includes("request illegal")||a.includes("account blocked")?P.ACCOUNT_FAULT:/"code"\s*:\s*"?14017"?/.test(s)||a.includes("trial not activated")||a.includes("trial version is not yet activated")?P.SOFT_RATE:e===429&&/"code"\s*:\s*"?14018"?/.test(s)?P.HARD_CREDIT:e===429?P.SOFT_RATE:/"code"\s*:\s*"?14018"?/.test(s)||a.includes("insufficient credit")||a.includes("credits exhausted")||a.includes("credit exhausted")||a.includes("out of credit")||a.includes("no credit")||a.includes("credit not enough")||a.includes("not enough credit")||a.includes("payment required")||a.includes("\u4F59\u989D\u4E0D\u8DB3")||a.includes("\u79EF\u5206\u4E0D\u8DB3")||a.includes("\u989D\u5EA6\u4E0D\u8DB3")||a.includes("\u79EF\u5206\u7528\u5B8C")||a.includes("\u6CA1\u6709\u79EF\u5206")?P.HARD_CREDIT:/"code"\s*:\s*"?6004"?/.test(s)||a.includes("rate limit")||a.includes("rate-limiting")||a.includes("rate-limited")||a.includes("too many requests")||a.includes("usage limit")||a.includes("frequency")||a.includes("\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41")||a.includes("\u9650\u6D41")?P.SOFT_RATE:(e===400||e===404||e===413)&&(/"code"\s*:\s*"?11115"?/.test(s)||a.includes("prompt is too long"))?P.PROMPT_TOO_LONG:e===404?P.NOT_FOUND:e>=500?P.SERVER:e===403?P.WAF_BLOCK:As(a)||a.includes("image_invalid")||a.includes("invalid image")?P.IMAGE_INVALID:/"code"\s*:\s*"?11128"?/.test(s)||a.includes("blocked by security policy")||a.includes("unapproved channel")||a.includes("illegal api invocation")||a.includes("conversation id missing")||a.includes("channel verification")||a.includes("not sent from an official client")||a.includes("sensitive")||a.includes("violation")?P.CONTENT_BLOCKED:/"code"\s*:\s*"?11101"?/.test(s)||a.includes("unmarshal")||a.includes("bad param")?P.BAD_PARAMS:P.CLIENT}refreshToken(e){let t=e?.account?.uid||"";if(!t)return this._doRefreshToken(e);if(this.refreshFlights.has(t))return this.refreshFlights.get(t);let s=Promise.resolve().then(()=>this._doRefreshToken(e)).finally(()=>{this.refreshFlights.get(t)===s&&this.refreshFlights.delete(t)});return this.refreshFlights.set(t,s),s}async _doRefreshToken(e){if(!e.auth?.refreshToken)throw new Error("No refresh token available");let s=`${this.getChatBase(e)}${la}`,a=this.buildHeaders(e,!1);a["X-Refresh-Token"]=e.auth.refreshToken,a["X-Auth-Refresh-Source"]="plugin";let n=await this._fetchForAccount(e,s,{method:"POST",headers:a,signal:AbortSignal.timeout(15e3)}),r=await n.json().catch(()=>({}));if(!n.ok||r.code!==0&&r.code!==200)throw new Error(r.msg||`Token \u5237\u65B0\u5931\u8D25 (HTTP ${n.status})`);let l=r.data||{},c=l.accessToken||l.access_token,i=l.refreshToken||l.refresh_token||e.auth.refreshToken,d=l.expiresIn||7200;if(!c)throw new Error("\u672A\u8FD4\u56DE\u6709\u6548 accessToken");if(e.auth.accessToken=c,e.auth.refreshToken=i,e.auth.expiresAt=Date.now()+d*1e3,e.updatedAt=Date.now(),typeof this.onTokenRefresh=="function")try{this.onTokenRefresh(e)}catch{}return e}async fetchBalance(e,t=!1){let s=e.auth?.realm==="global",a=this.getBillingBase(e),n=s?as:ss,r=s?ss:as,l=async x=>{let S=`${a}${x}`,E=Date.now(),B=await this._fetchForAccount(e,S,{method:"POST",headers:this.buildHeaders(e,!1),body:JSON.stringify({PageNumber:1,PageSize:100,ProductCode:"p_tcaca",Status:[0,3],PackageEndTimeRangeBegin:co(E),PackageEndTimeRangeEnd:co(E+365*101*86400*1e3)}),signal:AbortSignal.timeout(1e4)}),L=await B.json().catch(()=>({}));return{res:B,data:L}},{res:c,data:i}=await l(n);if((c.status===401||i.code===401||i.code===12153||i.code===10002||typeof i.msg=="string"&&/token|auth|expire|unauthorized/i.test(i.msg))&&e.auth?.refreshToken)try{await this.refreshToken(e);let x=await l(n);c=x.res,i=x.data}catch(x){throw new Error(`Token \u5DF2\u5931\u6548\u4E14\u5237\u65B0\u5931\u8D25: ${x.message}`)}if(c.status===404){let x=await l(r);x.res.ok&&(c=x.res,i=x.data)}if(!c.ok||i.code!==0&&i.code!==200)throw new Error(i.msg||`\u67E5\u8BE2\u4F59\u989D\u5931\u8D25 (${c.status})`);let u=i.data||{},p=0,h=0,k=0,b=0,v=0,I=0,A=0,D=0,C=0,M=0,R=0,g=[],m=Date.now(),f=Number(this.configStore?.get?.("expiringSoonHours")||168),y=(f>0?f:168)*3600*1e3,w=(x,S)=>{if(x!=null&&String(x).trim()!==""){let B=Number(String(x).trim());if(Number.isFinite(B))return B}let E=Number(S??0);return Number.isFinite(E)?E:0},_=u.Response?.Data?.Accounts||i.Response?.Data?.Accounts||[];if(Array.isArray(_)&&_.length>0)for(let x of _){M++;let S=w(x.CycleCapacitySizePrecise,x.CycleCapacitySize),E=w(x.CycleCapacityRemainPrecise,x.CycleCapacityRemain),B=w(x.CycleCapacityUsedPrecise,x.CycleCapacityUsed),L=w(x.CapacitySizePrecise,x.CapacitySize),N=w(x.CapacityRemainPrecise,x.CapacityRemain),Z=w(x.CapacityUsedPrecise,x.CapacityUsed),U=0,K=0,F=0;S>0||E>0||B>0?(K=S>0?S:E+B,U=Math.max(0,K>0?Math.min(K,E):E),F=B>0?B:Math.max(0,K-U)):(U=Math.max(0,N),K=L>0?L:U+Z,F=Z>0?Z:Math.max(0,K-U));let oe=x.CycleEndTime||x.ExpiredTime||"",Y=oe?uo(oe):NaN,Te=!Number.isNaN(Y)&&Y<=m-60*1e3,he=x.Status===3||Te;he||(p+=U),h+=K,k+=F;let we=String(x.PackageName||"\u79EF\u5206\u5305"),Q=we.toLowerCase();he||(Q.includes("subscription")||Q.includes("\u8BA2\u9605")||Q.includes("free plan")||Q.includes("base")?b+=U:Q.includes("bonus")||Q.includes("gift")||Q.includes("\u8BD5\u7528")||Q.includes("\u8D60\u9001")||Q.includes("\u6D3B\u52A8")||Q.includes("trial")?v+=U:I+=U),!he&&!Number.isNaN(Y)&&U>0&&((!C||Y<C)&&(C=Y),Y<=m+y&&(A+=U,(!D||Y<D)&&(D=Y))),(!he&&U>0||!he&&K>0)&&(R++,g.push({name:we,remain:U,used:F,size:K,expireTime:oe,expireAtMs:Number.isNaN(Y)?0:Y}))}else if(Array.isArray(u.userPackageList))for(let x of u.userPackageList){M++;let S=x.remain||0,E=x.used||0,B=x.expireTime||x.expiresAt||"",L=B?uo(B):NaN,N=!Number.isNaN(L)&&L<=m-60*1e3;N||(p+=S,v+=S,S>0&&R++,!Number.isNaN(L)&&S>0&&((!C||L<C)&&(C=L),L<=m+y&&(A+=S,(!D||L<D)&&(D=L)))),k+=E,h+=S+E,N||g.push({name:x.packageName||x.name||"\u79EF\u5206\u5305",remain:S,used:E,size:S+E,expireTime:B,expireAtMs:Number.isNaN(L)?0:L})}else{let x=Number(u.Response?.Data?.TotalDosage??i.Response?.Data?.TotalDosage??0);p=u.totalRemain??u.remain??u.points??(x>0?x:0),h=p}if(s&&!t&&p<=0&&R===0&&!e._trialAutoChecked){e._trialAutoChecked=!0;try{if((await _e(e,this))?.claimed)return await this.fetchBalance(e,!0)}catch{}}return g.sort((x,S)=>{let E=Number(x.expireAtMs||0),B=Number(S.expireAtMs||0);return E>0&&B>0&&E!==B?E-B:E>0&&B<=0?-1:B>0&&E<=0?1:Number(S.remain||0)-Number(x.remain||0)}),{remain:Math.round(p*100)/100,total:Math.round(h*100)/100,used:Math.round(k*100)/100,baseRemain:Math.round(b*100)/100,bonusRemain:Math.round(v*100)/100,purchasedRemain:Math.round(I*100)/100,expiringRemain:Math.round(A*100)/100,earliestExpireAt:D,nextExpireAt:C,packCount:M,activePackCount:R,packages:g,fetchedAt:Date.now()}}async fetchModels(e){let t=e.auth?.realm==="global",s=this.getChatBase(e),a=t?"global:":"cn:",n=[],r=new Set,l=i=>{if(!i||typeof i!="object")return;let d=i.id||i.model||i.name;if(!d||i.disabled)return;let u=/^(cn:|global:)/i.test(d)?d:`${a}${d}`;if(r.has(u))return;r.add(u);let p=os(i.credits||i.rate,i.tags),h=Array.isArray(i.reasoning?.supportedEfforts)?i.reasoning.supportedEfforts:i.reasoning?.effort?[i.reasoning.effort]:i.supportedEfforts||[],k=i.reasoning?.defaultEffort||i.reasoning?.effort||"",b=Number(i.maxInputTokens||i.maxAllowedSize||i.contextWindow||i.context_length||0),v=Number(i.maxOutputTokens||i.maxTokens||0),I=this.modelCatalog.lookupLimits(d,b,v);n.push({id:u,bareId:d,realm:t?"global":"cn",name:i.displayName||i.name||d,description:i.descriptionZh||i.descriptionEn||i.description||"",credits:p.credits,rate:p.rate,multiplier:p.multiplier,isFree:p.isFree,badge:p.badge,vendor:i.vendor||"",tags:Array.isArray(i.tags)?i.tags:[],isDefault:!!i.isDefault,supportsImages:!!(i.supportsImages??i.multimodal??!i.disabledMultimodal),supportsReasoning:!!i.supportsReasoning,supportsToolCall:!!(i.supportsToolCall??!0),onlyReasoning:!!i.onlyReasoning,canDisableThinking:i.reasoning?.canDisableThinking,contextWindow:I.contextWindow,maxTokens:I.maxTokens,supportedEfforts:h,defaultEffort:k})},c=async i=>{let d=await this._fetchForAccount(e,`${s}${i}`,{headers:this.buildHeaders(e,!1),signal:AbortSignal.timeout(1e4)});if(d.status===401&&e.auth?.refreshToken)try{await this.refreshToken(e),d=await this._fetchForAccount(e,`${s}${i}`,{headers:this.buildHeaders(e,!1),signal:AbortSignal.timeout(1e4)})}catch{}return d.ok?await d.json().catch(()=>null):null};for(let i of[ca,da])try{let d=await c(i);if(d&&(d.code===0||d.code===200||Array.isArray(d.data)||d.data?.models)){let u=d.data?.models||(Array.isArray(d.data)?d.data:d.models||[]);for(let p of u)l(p);if(n.length>0)break}}catch{}if(n.length===0)for(let i of[pa,"/v2/models",ua])try{let d=await c(i);if(!d)continue;let u=d.data?.config?.models||d.data?.models||d.models||(Array.isArray(d.data)?d.data:[]);for(let p of u)l(p)}catch{}return n}async chatStream(e,t,s,a={}){let n=e.auth?.realm||"cn",r=e.account?.uid||"",l=(t.model||"").replace(/^(cn:|global:|solo:|trae:)/i,"");if(no(l))return{isVideo:!0,executeVideo:C=>ro(e,l,t.messages,C)};let c=await oo(t.messages),i=t.conversation_id||t.conversationId||a.conversationId||Ue.default.randomUUID(),d=a.conversationRequestId||Ue.default.randomBytes(16).toString("hex"),u=ao(t,c,{realm:n,uid:r,bareModel:l,conversationId:i}),h=`${this.getChatBase(e)}${ia}`,k={conversationId:i,conversationRequestId:d,traceId:a.traceId||d},b=this.buildHeaders(e,!0,k),v=JSON.stringify(u),I=v;this.gzipMinBytes>0&&Buffer.byteLength(v,"utf8")>=this.gzipMinBytes&&(I=po.default.gzipSync(v),b["Content-Encoding"]="gzip");let A=await this._fetchForAccount(e,h,{method:"POST",headers:b,body:I,signal:s}),D="";if(A.status===401&&e.auth?.refreshToken)try{await this.refreshToken(e);let C=this.buildHeaders(e,!0,k);b["Content-Encoding"]==="gzip"&&(C["Content-Encoding"]="gzip"),A=await this._fetchForAccount(e,h,{method:"POST",headers:C,body:I,signal:s})}catch(C){D=C?.message||String(C),console.warn(`[upstream] chatStream 401 \u81EA\u52A8\u5237\u65B0 Token \u5931\u8D25 (${e.account?.uid}): ${D}`)}if(!A.ok){let C=await A.text().catch(()=>"");if(n==="global"&&(/"code"\s*:\s*"?14017"?/.test(C)||/trial (version is )?not (yet )?activated/i.test(C)))try{if((await _e(e,this))?.ok){let g=await this._fetchForAccount(e,h,{method:"POST",headers:this.buildHeaders(e,!0,k),body:I,signal:s});if(g.ok)return{ok:!0,status:g.status,response:g,bodyStream:g.body};A=g,C=await g.text().catch(()=>C)}}catch{}let M=this.classifyError(A.status,C);if(M===P.CONTENT_BLOCKED||A.status===403){let R=u.messages.map(m=>m.role==="system"?{...m,content:Ht}:m),g={...u,messages:R};try{let m=await this._fetchForAccount(e,h,{method:"POST",headers:this.buildHeaders(e,!0,k),body:JSON.stringify(g),signal:s});if(m.ok)return{ok:!0,degradedTriggered:!0,status:m.status,response:m,bodyStream:m.body};C=await m.text().catch(()=>C),M=this.classifyError(m.status,C)}catch{}}return{ok:!1,status:A.status,kind:M,message:D&&A.status===401?`${C||`\u4E0A\u6E38\u8FD4\u56DE HTTP ${A.status}`} (auto-refresh failed: ${D})`:C||`\u4E0A\u6E38\u8FD4\u56DE HTTP ${A.status}`}}return{ok:!0,status:A.status,response:A,bodyStream:A.body}}};var at=$(require("node:fs"),1),Os=$(require("node:path"),1),ho=$(require("node:os"),1);function br(o){return Math.round((Number(o)||0)*100)/100}function ye(o){return Math.round((Number(o)||0)*1e3)/1e3}function mo(){return{requests:0,success:0,failed:0,inputTokens:0,outputTokens:0,cacheHitTokens:0,cacheMissTokens:0,cacheWriteTokens:0,credit:0,creditSamples:0,ttfbSumMs:0,ttfbCount:0,latSumMs:0,genSecSum:0,lastSeen:0}}var Wt=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||Os.default.join(ho.default.homedir(),".dsh"),this.filePath=Os.default.join(this.dshHome,".workbuddy2api-usage.json"),this.recentLogs=[],this.nextLogId=1,this.data={days:{},modelStats:{},summary:{totalRequests:0,totalSuccess:0,totalFailed:0,totalInputTokens:0,totalOutputTokens:0,totalCredit:0}},this.load()}load(){try{if(at.default.existsSync(this.filePath)){let e=JSON.parse(at.default.readFileSync(this.filePath,"utf8"));this.data={days:e.days||{},modelStats:e.modelStats||{},summary:{totalRequests:0,totalSuccess:0,totalFailed:0,totalInputTokens:0,totalOutputTokens:0,totalCredit:0,...e.summary||{}}}}}catch{}}save(){try{at.default.existsSync(this.dshHome)||at.default.mkdirSync(this.dshHome,{recursive:!0});let e=Object.keys(this.data.days).sort();if(e.length>60)for(let t of e.slice(0,e.length-60))delete this.data.days[t];at.default.writeFileSync(this.filePath,JSON.stringify(this.data,null,2),"utf8")}catch{}}getTodayKey(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}record(e,t=0,s=0,a=!1,n={}){let r=this.getTodayKey(),l=String(new Date().getHours()),c=Math.max(0,Math.round(Number(t)||0)),i=Math.max(0,Math.round(Number(s)||0)),d=Math.max(0,Number(n.credit||0)||0),u=!!(n.hasCredit||d>0),p=n.success!==!1,h=Math.max(0,Number(n.ttfbMs||0)||0),k=Math.max(0,Number(n.durationMs||0)||0),b=Math.max(0,Number(n.cacheHitTokens||0)||0),v=Math.max(0,Number(n.cacheMissTokens||0)||0),I=Math.max(0,Number(n.cacheWriteTokens||0)||0);this.data.days[r]||(this.data.days[r]={requests:0,inputTokens:0,outputTokens:0,credit:0,cacheHits:0,models:{},modelStats:{},hours:{}});let A=this.data.days[r];A.modelStats||(A.modelStats={}),A.requests+=1,A.inputTokens+=c,A.outputTokens+=i,A.credit=ye((A.credit||0)+d),(a||b>0)&&(A.cacheHits=(A.cacheHits||0)+1),A.models[e]=(A.models[e]||0)+1,A.hours[l]||(A.hours[l]={requests:0,tokens:0,credit:0}),A.hours[l].requests+=1,A.hours[l].tokens+=c+i,A.hours[l].credit=ye((A.hours[l].credit||0)+d);let D=M=>{if(M.requests+=1,p?M.success+=1:M.failed+=1,M.inputTokens+=c,M.outputTokens+=i,M.cacheHitTokens+=b,M.cacheMissTokens+=v,M.cacheWriteTokens+=I,u&&(M.credit=ye((M.credit||0)+d),M.creditSamples=(M.creditSamples||0)+1),h>0&&(M.ttfbSumMs+=h,M.ttfbCount+=1),k>0){M.latSumMs+=k;let R=k>h?k-h:k;i>0&&R>0&&(M.genSecSum+=R/1e3)}return M.lastSeen=Date.now(),M},C=String(e||"unknown");A.modelStats[C]=D(A.modelStats[C]||mo()),this.data.modelStats||(this.data.modelStats={}),this.data.modelStats[C]=D(this.data.modelStats[C]||mo()),this.data.summary.totalRequests+=1,p?this.data.summary.totalSuccess=(this.data.summary.totalSuccess||0)+1:this.data.summary.totalFailed=(this.data.summary.totalFailed||0)+1,this.data.summary.totalInputTokens+=c,this.data.summary.totalOutputTokens+=i,this.data.summary.totalCredit=ye((this.data.summary.totalCredit||0)+d),this.save()}addRequestLog(e){let t=new Date,s=n=>String(n).padStart(2,"0"),a={id:this.nextLogId++,timestamp:Date.now(),time:`${s(t.getHours())}:${s(t.getMinutes())}:${s(t.getSeconds())}`,model:e.model||"-",rate:e.rate||"-",mode:e.mode||"stream",protocol:e.protocol||"openai",status:e.status||200,uid:e.uid?String(e.uid).slice(0,8):"-",account:e.account||"-",realm:e.realm||"-",ttfbMs:Math.round(Number(e.ttfbMs||0)),durationMs:Math.round(Number(e.durationMs||0)),promptTokens:Math.round(Number(e.promptTokens||0)),completionTokens:Math.round(Number(e.completionTokens||0)),totalTokens:Math.round(Number(e.promptTokens||0)+Number(e.completionTokens||0)),tokensPerSec:Number(e.tokensPerSec||0),credit:e.hasCredit?ye(e.credit):null,cacheHit:!!e.cacheHit,error:e.error||""};return this.recentLogs.unshift(a),this.recentLogs.length>100&&(this.recentLogs.length=100),a}getRecentLogs(){return[...this.recentLogs]}getAvailableDates(){let e=this.getTodayKey(),t=Object.keys(this.data.days||{});return t.includes(e)||t.push(e),t.sort().reverse()}_buildBreakdown(e={},t=null){let s=[];for(let[a,n]of Object.entries(e||{})){let r=(n.inputTokens||0)+(n.outputTokens||0),l=(n.cacheHitTokens||0)+(n.cacheMissTokens||0),c=l>0?Math.round((n.cacheHitTokens||0)/l*100):0,i=t?.get(a)||t?.get(`global:${a}`)||t?.get(`cn:${a}`);s.push({model:a,rate:i?.rate||"-",multiplier:i?.multiplier??null,isFree:!!i?.isFree,requests:n.requests||0,success:n.success||0,failed:n.failed||0,inputTokens:n.inputTokens||0,outputTokens:n.outputTokens||0,totalTokens:r,cacheHitTokens:n.cacheHitTokens||0,cacheMissTokens:n.cacheMissTokens||0,cacheHitRate:c,credit:ye(n.credit||0),creditPerReq:n.requests>0?ye((n.credit||0)/n.requests):0,costPer1k:r>0&&n.credit>0?ye(n.credit/r*1e3):0,avgTtfbMs:n.ttfbCount>0?Math.round(n.ttfbSumMs/n.ttfbCount):0,avgLatencyMs:n.requests>0?Math.round((n.latSumMs||0)/n.requests):0,tokensPerSec:n.genSecSum>.05?br((n.outputTokens||0)/n.genSecSum):0,lastSeen:n.lastSeen||0})}return s.sort((a,n)=>n.requests-a.requests),s}getStats(e=null,t=""){let s=this.getTodayKey(),a=t&&this.data.days[t]?t:s,n=this.data.days[a]||{requests:0,inputTokens:0,outputTokens:0,credit:0,cacheHits:0,hours:{},models:{},modelStats:{}},r=[],l=new Date;for(let d=6;d>=0;d--){let u=new Date(l.getTime()-d*864e5),p=`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`,h=this.data.days[p]||{requests:0,inputTokens:0,outputTokens:0,credit:0,cacheHits:0},k=h.inputTokens+h.outputTokens,b=h.requests>0?Math.round((h.cacheHits||0)/h.requests*100):0;r.push({date:p.slice(5),fullDate:p,requests:h.requests,tokens:k,credit:ye(h.credit||0),hitRate:b})}let c=[];for(let d=0;d<24;d++){let u=String(d);c.push({hour:`${u}\u65F6`,tokens:n.hours?.[u]?.tokens||0,requests:n.hours?.[u]?.requests||0,credit:ye(n.hours?.[u]?.credit||0)})}let i=t?this._buildBreakdown(n.modelStats||{},e):this._buildBreakdown(this.data.modelStats||{},e);return{activeDate:a,availableDates:this.getAvailableDates(),today:{requests:n.requests,inputTokens:n.inputTokens,outputTokens:n.outputTokens,totalTokens:n.inputTokens+n.outputTokens,credit:ye(n.credit||0),models:n.models},summary:this.data.summary,trend7d:r,hourly:c,modelBreakdown:i,recentLogs:this.getRecentLogs()}}reset(){this.data={days:{},modelStats:{},summary:{totalRequests:0,totalSuccess:0,totalFailed:0,totalInputTokens:0,totalOutputTokens:0,totalCredit:0}},this.recentLogs=[],this.save()}};var $o=$(require("node:http"),1);function Fe(o){o.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache, no-transform",Connection:"keep-alive","X-Accel-Buffering":"no","Access-Control-Allow-Origin":"*"}),o.flush&&o.flush()}function yr(o){let e=o?.usage;if(!e||typeof e!="object")return null;let t=Number(e.prompt_tokens??e.input_tokens??0)||0,s=Number(e.completion_tokens??e.output_tokens??0)||0,a=Number(e.total_tokens??t+s)||0,n=Number(e.prompt_cache_hit_tokens??e.prompt_tokens_details?.cached_tokens??e.cache_read_input_tokens??e.cached_tokens??0)||0,r=Number(e.prompt_cache_miss_tokens??0)||0,l=Number(e.prompt_cache_write_tokens??0)||0,c=typeof e.credit=="number"&&!Number.isNaN(e.credit),i=c?Number(e.credit):0;return{promptTokens:t,completionTokens:s,totalTokens:a,cachedTokens:n,cacheHitTokens:n,cacheMissTokens:r,cacheWriteTokens:l,cacheHit:n>0,credit:i,hasCredit:c,quota:e.quota&&typeof e.quota=="object"?e.quota:null}}function kr(o,e=3e3,t=null){if(!o)return()=>{};let s=setInterval(()=>{try{if(o.writableEnded||o.destroyed){clearInterval(s);return}if(typeof t=="function"&&!t())return;o.write(`: ping

`),o.flush&&o.flush()}catch{clearInterval(s)}},e);return s.unref&&s.unref(),()=>clearInterval(s)}function Ns(o,e={}){let t=typeof e=="function"?{onEvent:e}:e||{},{onEvent:s=null,forwardRaw:a=!0,heartbeatMs:n=3e3,startTime:r=Date.now(),transformErrorFrame:l=null}=t,c="",i=!1,d=Date.now(),u=!1,p=0,h=0,k=0,b=0,v=0,I=0,A=!1,D=null,C=!1,M=0,R=!1,g=0,m=0,f=o&&n>0?kr(o,n,()=>u?!1:c.length===0&&Date.now()-d>=Math.max(500,n-200)):()=>{},y=w=>{if(!w.trim())return;let x=w.split(`
`),S=[];for(let B of x)B.startsWith("data:")&&S.push(B.slice(5).trimStart());let E=S.join(`
`).trim();if(E==="[DONE]")R=!0,typeof s=="function"&&s(null,"[DONE]",w);else if(E){let B=null;try{B=JSON.parse(E)}catch{}if(B){let L=Date.now();g||(g=L),m=L;let N=yr(B);N&&(N.promptTokens>0&&(p=Math.max(p,N.promptTokens)),N.completionTokens>0&&(h=Math.max(h,N.completionTokens)),N.cacheHitTokens>0&&(k=Math.max(k,N.cacheHitTokens)),N.cacheMissTokens>0&&(b=Math.max(b,N.cacheMissTokens)),N.cacheWriteTokens>0&&(v=Math.max(v,N.cacheWriteTokens)),N.cacheHit&&(C=!0),N.hasCredit&&(A=!0,I=Math.max(I,N.credit)),N.quota&&(D=N.quota));let U=B.choices?.[0]?.delta;U&&(typeof U.content=="string"&&(M+=U.content.length),typeof U.reasoning_content=="string"&&(M+=U.reasoning_content.length))}if(B&&B.error&&typeof l=="function"){let L=l(B);L&&(B=L,w=`data: ${JSON.stringify(L)}`)}typeof s=="function"&&s(B,E,w)}else typeof s=="function"&&s(null,"",w);a&&o&&!o.writableEnded&&(o.write(`${w}

`),o.flush&&o.flush(),d=Date.now())};return{push(w){if(!w||u)return;let _=(i?"\r":"")+String(w);i=_.endsWith("\r"),i&&(_=_.slice(0,-1)),_=_.replace(/\r\n/g,`
`).replace(/\r/g,`
`),c+=_,d=Date.now();let x;for(;(x=c.indexOf(`

`))!==-1;){let S=c.slice(0,x);c=c.slice(x+2),y(S)}},finish(){u||(i&&(c+=`
`,i=!1),c.trim().length>0&&y(c),c="",a&&o&&!o.writableEnded&&!R&&o.write(`data: [DONE]

`),u=!0,f())},stop(){u=!0,f()},markActivity(){d=Date.now()},getUsage(){let w=h>0?h:M>0?Math.max(1,Math.ceil(M/3)):0,_=g>r?g-r:0,x=m>g?(m-g)/1e3:0,S=x>.05&&w>0?Number((w/x).toFixed(1)):0;return{promptTokens:p,completionTokens:w,totalTokens:p+w,cacheHit:C,cacheHitTokens:k,cacheMissTokens:b,cacheWriteTokens:v,credit:I,hasCredit:A,quota:D,ttfbMs:_,tokensPerSec:S}}}}function $s(o,e,t,s=null){let a={id:o||`chatcmpl-${Date.now()}`,object:"chat.completion.chunk",created:Math.floor(Date.now()/1e3),model:e||"workbuddy",choices:[{index:0,delta:t?{content:t}:{},finish_reason:s}]};return`data: ${JSON.stringify(a)}

`}var bo=$(require("node:crypto"),1);function ht(o="msg"){return`${o}_${bo.default.randomBytes(10).toString("hex")}`}function wr(o,e={}){if(typeof o!="string"||!o.trim())return e;try{return JSON.parse(o)}catch{return e}}function go(o){return typeof o=="string"?o:Array.isArray(o)?o.map(e=>typeof e=="string"?e:e?.type==="text"?e.text||"":e?.type==="image"?"[image]":JSON.stringify(e)).filter(Boolean).join(`
`):o?JSON.stringify(o):""}function yo(o){switch(o){case"tool_calls":return"tool_use";case"length":return"max_tokens";case"content_filter":return"refusal";default:return"end_turn"}}function ko(o={}){let e=[];if(typeof o.system=="string"&&o.system)e.push({role:"system",content:o.system});else if(Array.isArray(o.system)){let s=o.system.map(a=>typeof a=="string"?a:a?.text||"").filter(Boolean).join(`
`);s&&e.push({role:"system",content:s})}for(let s of o.messages||[])if(s){if(s.role==="user"){if(typeof s.content=="string"){e.push({role:"user",content:s.content});continue}if(!Array.isArray(s.content)){e.push({role:"user",content:String(s.content||"")});continue}let a=[],n=[];for(let r of s.content)if(r){if(r.type==="tool_result")a.push({role:"tool",tool_call_id:r.tool_use_id||"",content:go(r.content)});else if(r.type==="text")n.push({type:"text",text:r.text||""});else if(r.type==="image"&&r.source)if(r.source.type==="base64"){let l=r.source.media_type||"image/png";n.push({type:"image_url",image_url:{url:`data:${l};base64,${r.source.data||""}`}})}else r.source.type==="url"&&r.source.url&&n.push({type:"image_url",image_url:{url:r.source.url}})}for(let r of a)e.push(r);n.length>0&&(n.every(r=>r.type==="text")?e.push({role:"user",content:n.map(r=>r.text).join(`
`)}):e.push({role:"user",content:n}));continue}if(s.role==="assistant"){if(typeof s.content=="string"){e.push({role:"assistant",content:s.content});continue}if(!Array.isArray(s.content)){e.push({role:"assistant",content:String(s.content||"")});continue}let a="",n="",r=[];for(let c of s.content)c&&(c.type==="thinking"?n+=c.thinking||"":c.type==="text"?a+=c.text||"":c.type==="tool_use"&&r.push({id:c.id||ht("call"),type:"function",function:{name:c.name||"",arguments:typeof c.input=="string"?c.input:JSON.stringify(c.input||{})}}));let l={role:"assistant",content:a||(r.length>0?null:"")};n&&(l.reasoning_content=n),r.length>0&&(l.tool_calls=r),e.push(l);continue}e.push({role:s.role||"user",content:go(s.content)})}let t={model:o.model||"",messages:e,max_tokens:o.max_tokens||8192,stream:!!o.stream};if(o.metadata&&typeof o.metadata=="object"&&(t.metadata=o.metadata),typeof o.temperature=="number"&&(t.temperature=o.temperature),typeof o.top_p=="number"&&(t.top_p=o.top_p),Array.isArray(o.stop_sequences)&&o.stop_sequences.length>0&&(t.stop=o.stop_sequences),Array.isArray(o.tools)&&o.tools.length>0&&(t.tools=o.tools.map(s=>({type:"function",function:{name:s.name,description:s.description||"",parameters:s.input_schema||{type:"object",properties:{}}}}))),o.tool_choice){let s=o.tool_choice;s.type==="auto"?t.tool_choice="auto":s.type==="any"?t.tool_choice="required":s.type==="none"?t.tool_choice="none":s.type==="tool"&&s.name&&(t.tool_choice={type:"function",function:{name:s.name}})}if(o.thinking?.type==="enabled"){let s=Number(o.thinking.budget_tokens||0);s>24576?t.reasoning_effort="max":s>8192?t.reasoning_effort="high":s>2048?t.reasoning_effort="medium":t.reasoning_effort="high"}return t}function Hs(o,e){let t=o?.choices?.[0]||{},s=t.message||{},a=[];if(s.reasoning_content&&a.push({type:"thinking",thinking:s.reasoning_content}),s.content&&a.push({type:"text",text:s.content}),Array.isArray(s.tool_calls))for(let l of s.tool_calls)a.push({type:"tool_use",id:l.id||ht("toolu"),name:l.function?.name||"",input:wr(l.function?.arguments,{})});a.length===0&&a.push({type:"text",text:""});let n=o?.usage||{},r=n.prompt_tokens_details?.cached_tokens||0;return{id:o?.id?.startsWith("msg_")?o.id:ht("msg"),type:"message",role:"assistant",model:e||o?.model||"workbuddy",content:a,stop_reason:yo(t.finish_reason),stop_sequence:null,usage:{input_tokens:n.prompt_tokens||0,output_tokens:n.completion_tokens||0,...r>0?{cache_read_input_tokens:r}:{}}}}function pe(o,e,t){!o||o.writableEnded||(o.write(`event: ${e}
data: ${JSON.stringify(t)}

`),o.flush&&o.flush())}function Us(o,e){Fe(o);let t=ht("msg"),s=!1,a=0,n=null,r=new Map,l=null,c={promptTokens:0,completionTokens:0,cachedTokens:0},i=!1,d=()=>{s||(s=!0,pe(o,"message_start",{type:"message_start",message:{id:t,type:"message",role:"assistant",model:e||"workbuddy",content:[],stop_reason:null,stop_sequence:null,usage:{input_tokens:0,output_tokens:0}}}))},u=()=>{n&&(pe(o,"content_block_stop",{type:"content_block_stop",index:n.index}),n=null)},p=()=>{for(let h of r.values())h.closed||(pe(o,"content_block_stop",{type:"content_block_stop",index:h.blockIndex}),h.closed=!0)};return d(),{pushOpenAIEvent(h){if(!h||i)return;if(h.error){i=!0,u(),p(),pe(o,"error",{type:"error",error:{type:h.error.type||"api_error",message:h.error.message||"Upstream streaming error",...h.error.gateway_hint?{gateway_hint:h.error.gateway_hint}:{}}}),o.writableEnded||o.end();return}if(h.usage){let v=Number(h.usage.prompt_tokens||0),I=Number(h.usage.completion_tokens||0),A=Number(h.usage.prompt_tokens_details?.cached_tokens||0);v>0&&(c.promptTokens=Math.max(c.promptTokens,v)),I>0&&(c.completionTokens=Math.max(c.completionTokens,I)),A>0&&(c.cachedTokens=Math.max(c.cachedTokens,A))}let k=h.choices?.[0];if(!k)return;k.finish_reason&&(l=k.finish_reason);let b=k.delta||{};if(typeof b.reasoning_content=="string"&&b.reasoning_content.length>0){if(n&&n.type!=="thinking"&&u(),!n){let v=a++;n={index:v,type:"thinking"},pe(o,"content_block_start",{type:"content_block_start",index:v,content_block:{type:"thinking",thinking:""}})}pe(o,"content_block_delta",{type:"content_block_delta",index:n.index,delta:{type:"thinking_delta",thinking:b.reasoning_content}})}if(typeof b.content=="string"&&b.content.length>0){if(n&&n.type!=="text"&&u(),!n){let v=a++;n={index:v,type:"text"},pe(o,"content_block_start",{type:"content_block_start",index:v,content_block:{type:"text",text:""}})}pe(o,"content_block_delta",{type:"content_block_delta",index:n.index,delta:{type:"text_delta",text:b.content}})}if(Array.isArray(b.tool_calls)){u();for(let v of b.tool_calls){let I=v.index??0,A=r.get(I);if(!A){let C=a++;A={blockIndex:C,id:v.id||ht("toolu"),name:v.function?.name||"",closed:!1},r.set(I,A),pe(o,"content_block_start",{type:"content_block_start",index:C,content_block:{type:"tool_use",id:A.id,name:A.name,input:{}}})}let D=v.function?.arguments;typeof D=="string"&&D.length>0&&pe(o,"content_block_delta",{type:"content_block_delta",index:A.blockIndex,delta:{type:"input_json_delta",partial_json:D}})}}},finish(h=null){if(i)return;i=!0,u(),p();let k=yo(l||(r.size>0?"tool_calls":"stop")),b=c.completionTokens||h?.completionTokens||0,v=c.promptTokens||h?.promptTokens||0;pe(o,"message_delta",{type:"message_delta",delta:{stop_reason:k,stop_sequence:null},usage:{output_tokens:b,input_tokens:v}}),pe(o,"message_stop",{type:"message_stop"}),o.writableEnded||o.end()}}}function wo(o={}){let e=0,t=0,s=0,a=0,n=l=>{if(!(!l||typeof l!="string"))for(let c=0;c<l.length;c++){let i=l.charCodeAt(c);i>=19968&&i<=40959?e++:t++}},r=l=>{if(typeof l=="string"){n(l);return}if(Array.isArray(l))for(let c of l)c&&(typeof c=="string"?n(c):c.type==="text"||c.type==="thinking"?n(c.text||c.thinking||""):c.type==="tool_use"?(n(c.name||""),n(typeof c.input=="string"?c.input:JSON.stringify(c.input||{}))):c.type==="tool_result"?r(c.content):c.type==="image"?s+=1024:n(JSON.stringify(c)))};if(o.system&&r(o.system),Array.isArray(o.messages))for(let l of o.messages)a+=4,l?.content&&r(l.content);return Array.isArray(o.tools)&&o.tools.length>0&&n(JSON.stringify(o.tools)),Math.max(1,Math.round(e*.7+t*.28+a+s))}var Le=$(require("node:crypto"),1),xr=Le.default.randomBytes(16).toString("hex");function xo(o){if(typeof o=="string")return o;if(!Array.isArray(o))return"";let e="";for(let t of o){if(!t)continue;if(typeof t=="string"){e+=t;continue}let s=String(t.type||"").trim();if(!s||s==="text")e+=t.text||"";else{let a=Le.default.createHash("sha256").update(JSON.stringify(t)).digest("hex").slice(0,8);e+=`[${s}:${a}]`}}return e}function vo(o={},e={}){let t=e?.metadata&&typeof e.metadata=="object"?e.metadata:{};return t.conversation_id||t.conversationId||e?.conversation_id||e?.conversationId||o["x-conversation-id"]||o["x-session-id"]||e?.prompt_cache_key||""}function _o(o={},e={}){let t=e?.metadata&&typeof e.metadata=="object"?e.metadata:{};return t.conversation_id||t.conversationId||e?.conversation_id||e?.conversationId||o["x-conversation-id"]||""}function To(o={}){if((o?.metadata&&typeof o.metadata=="object"?o.metadata:{}).user_id||o?.user_id)return"";let t=Array.isArray(o?.messages)?o.messages:[];for(let s of t){if(s?.role!=="user")continue;let a=xo(s.content).trim();return a?`fb:${Le.default.createHash("sha256").update(a).digest("hex").slice(0,32)}`:""}return""}function Ao(o={}){let e=Array.isArray(o?.messages)?o.messages:[];for(let t=e.length-1;t>=0;t--){if(e[t]?.role!=="user")continue;let s=xo(e[t].content);return s?`u${t}:${s}`:""}return""}function So(o="",e=""){if(!e&&!o)return Le.default.randomBytes(16).toString("hex");let t=e&&o?`${o}:${e}`:e||o;return Le.default.createHash("sha256").update(`${xr}|${t}`).digest("hex").slice(0,32)}function Co(o=""){if(!o)return Le.default.randomUUID();let e=Le.default.createHash("sha256").update(`wb2a-uuid:${o}`).digest();e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=e.toString("hex");return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20,32)}`}var Io=$(require("node:crypto"),1);function ke(o="resp"){return`${o}_${Io.default.randomBytes(10).toString("hex")}`}function vr(o){if(typeof o=="string")return o;if(!Array.isArray(o))return o?String(o):"";let e=[];for(let t of o)if(t){if(typeof t=="string")e.push({type:"text",text:t});else if(t.type==="input_text"||t.type==="output_text"||t.type==="text")e.push({type:"text",text:t.text||""});else if(t.type==="input_image"||t.type==="image_url"){let s=typeof t.image_url=="string"?t.image_url:t.image_url?.url;s&&e.push({type:"image_url",image_url:{url:s}})}}return e.length>0&&e.every(t=>t.type==="text")?e.map(t=>t.text).join(`
`):e}function Eo(o={}){let e=[];if(typeof o.instructions=="string"&&o.instructions.trim()&&e.push({role:"system",content:o.instructions}),typeof o.input=="string")e.push({role:"user",content:o.input});else if(Array.isArray(o.input)){for(let s of o.input)if(s)if(s.type==="function_call")e.push({role:"assistant",content:null,tool_calls:[{id:s.call_id||s.id||ke("call"),type:"function",function:{name:s.name||"",arguments:typeof s.arguments=="string"?s.arguments:JSON.stringify(s.arguments||{})}}]});else if(s.type==="function_call_output")e.push({role:"tool",tool_call_id:s.call_id||"",content:typeof s.output=="string"?s.output:JSON.stringify(s.output||"")});else{let a=s.role||"user";e.push({role:a,content:vr(s.content)})}}let t={model:o.model||"",messages:e,stream:!!o.stream};return o.max_output_tokens&&(t.max_tokens=o.max_output_tokens),typeof o.temperature=="number"&&(t.temperature=o.temperature),typeof o.top_p=="number"&&(t.top_p=o.top_p),o.reasoning?.effort&&(t.reasoning_effort=o.reasoning.effort),o.prompt_cache_key&&(t.prompt_cache_key=o.prompt_cache_key),Array.isArray(o.tools)&&o.tools.length>0&&(t.tools=o.tools.map(s=>s.function?s:{type:"function",function:{name:s.name||"",description:s.description||"",parameters:s.parameters||{type:"object",properties:{}}}})),o.tool_choice&&(t.tool_choice=o.tool_choice),t}function Fs(o,e){let s=(o?.choices?.[0]||{}).message||{},a=o?.usage||{},n=[];s.reasoning_content&&n.push({id:ke("rs"),type:"reasoning",summary:[{type:"summary_text",text:s.reasoning_content}]});let r=s.content||"";if((r||!Array.isArray(s.tool_calls)||s.tool_calls.length===0)&&n.push({id:ke("msg"),type:"message",status:"completed",role:"assistant",content:[{type:"output_text",text:r,annotations:[]}]}),Array.isArray(s.tool_calls))for(let l of s.tool_calls)n.push({id:ke("fc"),type:"function_call",status:"completed",call_id:l.id||ke("call"),name:l.function?.name||"",arguments:l.function?.arguments||"{}"});return{id:ke("resp"),object:"response",created_at:Math.floor(Date.now()/1e3),status:"completed",model:e||o?.model||"workbuddy",output:n,output_text:r,usage:{input_tokens:a.prompt_tokens||0,output_tokens:a.completion_tokens||0,total_tokens:(a.prompt_tokens||0)+(a.completion_tokens||0)}}}function me(o,e,t){!o||o.writableEnded||(o.write(`event: ${e}
data: ${JSON.stringify({type:e,...t})}

`),o.flush&&o.flush())}function Mo(o,e){Fe(o);let t=ke("resp"),s=ke("msg"),a=Math.floor(Date.now()/1e3),n=!1,r="",l="",c=new Map,i={promptTokens:0,completionTokens:0},d=!1;me(o,"response.created",{response:{id:t,object:"response",created_at:a,status:"in_progress",model:e||"workbuddy",output:[]}});let u=()=>{n||(n=!0,me(o,"response.output_item.added",{output_index:0,item:{id:s,type:"message",status:"in_progress",role:"assistant",content:[]}}),me(o,"response.content_part.added",{item_id:s,output_index:0,content_index:0,part:{type:"output_text",text:"",annotations:[]}}))};return{pushOpenAIEvent(p){if(!p||d)return;if(p.usage){let k=Number(p.usage.prompt_tokens||0),b=Number(p.usage.completion_tokens||0);k>0&&(i.promptTokens=Math.max(i.promptTokens,k)),b>0&&(i.completionTokens=Math.max(i.completionTokens,b))}let h=p.choices?.[0]?.delta||{};if(typeof h.reasoning_content=="string"&&h.reasoning_content.length>0&&(l+=h.reasoning_content,me(o,"response.reasoning_summary_text.delta",{delta:h.reasoning_content})),typeof h.content=="string"&&h.content.length>0&&(u(),r+=h.content,me(o,"response.output_text.delta",{item_id:s,output_index:0,content_index:0,delta:h.content})),Array.isArray(h.tool_calls))for(let k of h.tool_calls){let b=k.index??0,v=c.get(b);v||(v={itemId:ke("fc"),callId:k.id||ke("call"),name:k.function?.name||"",arguments:"",outputIndex:b+(n?1:0)},c.set(b,v),me(o,"response.output_item.added",{output_index:v.outputIndex,item:{id:v.itemId,type:"function_call",status:"in_progress",call_id:v.callId,name:v.name,arguments:""}}));let I=k.function?.arguments;typeof I=="string"&&I.length>0&&(v.arguments+=I,me(o,"response.function_call_arguments.delta",{item_id:v.itemId,output_index:v.outputIndex,delta:I}))}},finish(p=null){if(d)return;d=!0;let h=[];if(l&&h.push({id:ke("rs"),type:"reasoning",summary:[{type:"summary_text",text:l}]}),n){me(o,"response.output_text.done",{item_id:s,output_index:0,content_index:0,text:r});let v={id:s,type:"message",status:"completed",role:"assistant",content:[{type:"output_text",text:r,annotations:[]}]};me(o,"response.output_item.done",{output_index:0,item:v}),h.push(v)}for(let v of c.values()){let I={id:v.itemId,type:"function_call",status:"completed",call_id:v.callId,name:v.name,arguments:v.arguments||"{}"};me(o,"response.function_call_arguments.done",{item_id:v.itemId,output_index:v.outputIndex,arguments:I.arguments}),me(o,"response.output_item.done",{output_index:v.outputIndex,item:I}),h.push(I)}let k=i.promptTokens||p?.promptTokens||0,b=i.completionTokens||p?.completionTokens||0;me(o,"response.completed",{response:{id:t,object:"response",created_at:a,status:"completed",model:e||"workbuddy",output:h,output_text:r,usage:{input_tokens:k,output_tokens:b,total_tokens:k+b}}}),o.writableEnded||o.end()}}}var Se=$(require("node:net"),1),Ro=$(require("node:os"),1);function We(o=""){let e=String(o||"").trim();if(!e)return"";e.startsWith("[")&&e.includes("]")?e=e.slice(1,e.indexOf("]")):e.includes(":")&&e.includes(".")&&e.lastIndexOf(":")>e.lastIndexOf(".")&&(e=e.slice(0,e.lastIndexOf(":")));let t=e.indexOf("%");if(t!==-1&&(e=e.slice(0,t)),e.toLowerCase().startsWith("::ffff:")){let s=e.slice(7);if(Se.default.isIPv4(s))return s}return e}function Ws(o){let e=o.split(".").map(Number);return e.length!==4||e.some(t=>!Number.isInteger(t)||t<0||t>255)?null:BigInt(e[0])<<24n|BigInt(e[1])<<16n|BigInt(e[2])<<8n|BigInt(e[3])}function js(o){let e=o.toLowerCase();if(e.includes("::")){let a=e.split("::");if(a.length>2)return null;let n=a[0]?a[0].split(":"):[],r=a[1]?a[1].split(":"):[],l=8-(n.length+r.length);if(l<0)return null;e=[...n,...Array(l).fill("0"),...r].join(":")}let t=e.split(":");if(t.length!==8)return null;let s=0n;for(let a of t){if(!/^[0-9a-f]{1,4}$/.test(a))return null;s=s<<16n|BigInt(parseInt(a,16))}return s}function Gs(o){let e=We(o);return e?e==="::1"?!0:Se.default.isIPv4(e)?e.startsWith("127."):!1:!1}function _r(o){let e=We(o);if(!e)return!1;if(Gs(e))return!0;if(Se.default.isIPv4(e)){let[s,a]=e.split(".").map(Number);return s===10||s===172&&a>=16&&a<=31||s===192&&a===168||s===169&&a===254}let t=e.toLowerCase();return t.startsWith("fc")||t.startsWith("fd")||t.startsWith("fe80:")}function Tr(o){let e=String(o||"").trim();if(!e)return null;if(!e.includes("/")){let p=We(e),h=Se.default.isIP(p);if(!h)throw new Error(`\u65E0\u6548\u7684 IP \u5730\u5740: ${e}`);let k=h===4?32:128,b=h===4?Ws(p):js(p);return{raw:p,version:h,bits:k,netVal:b,mask:(1n<<BigInt(k))-1n}}let[t,s]=e.split("/"),a=We(t),n=Se.default.isIP(a),r=Number(s),l=n===4?32:128;if(!n||!Number.isInteger(r)||r<0||r>l)throw new Error(`\u65E0\u6548\u7684 CIDR \u7F51\u6BB5: ${e}`);let c=n===4?Ws(a):js(a),i=BigInt(l-r),d=(1n<<BigInt(l))-1n,u=r===0?0n:d^(1n<<i)-1n;return{raw:`${a}/${r}`,version:n,bits:r,netVal:c&u,mask:u}}function zs(o=[]){let e=[];for(let n of o)for(let r of String(n||"").split(/[\s,;]+/)){let l=r.trim();l&&e.push(l)}let t=[],s=[],a=new Set;for(let n of e){let r=Tr(n);r&&!a.has(r.raw)&&(a.add(r.raw),t.push(r),s.push(r.raw))}return{parsed:t,normalized:s}}function ft(o){let e=We(o?.socket?.remoteAddress||"");if((Gs(e)||_r(e))&&o?.headers){let s=String(o.headers["x-forwarded-for"]||"");if(s)for(let n of s.split(",")){let r=We(n);if(Se.default.isIP(r))return r}let a=We(o.headers["x-real-ip"]||"");if(Se.default.isIP(a))return a}return e||"127.0.0.1"}function qs(){let o=Ro.default.networkInterfaces(),e=[],t=[];for(let s of Object.values(o))if(Array.isArray(s))for(let a of s)!a||a.internal||(a.family==="IPv4"?e.push(a.address):a.family==="IPv6"&&!a.address.toLowerCase().startsWith("fe80:")&&t.push(a.address));return[...new Set([...e.sort(),...t.sort()])]}function Bo(o,e={}){let t=ft(o);if(!e||!e.enabled)return{allowed:!0,clientIP:t};if(e.allowLocalhost!==!1&&Gs(t))return{allowed:!0,clientIP:t};let s=Se.default.isIP(t);if(!s)return{allowed:!1,clientIP:t};let a=s===4?Ws(t):js(t);if(a===null)return{allowed:!1,clientIP:t};try{let{parsed:n}=zs(e.allowedIPs||[]);for(let r of n)if(r.version===s&&(a&r.mask)===r.netVal)return{allowed:!0,clientIP:t}}catch{}return{allowed:!1,clientIP:t}}var nt=$(require("node:fs"),1),Js=$(require("node:path"),1),Lo=$(require("node:os"),1),Vs=$(require("node:crypto"),1),Ks="wb2a_session",Ar=10080*60*1e3;function Ce(o=16){return Vs.default.randomBytes(o).toString("hex")}function jt(){return`sk-wb2a-${Ce(20)}`}function gt(o,e){return Vs.default.createHash("sha256").update(`${e}:${o}`).digest("hex")}function ot(){return new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10)}function Po(o){let e=String(o?.headers?.cookie||""),t={};for(let s of e.split(";")){let a=s.indexOf("=");if(a===-1)continue;let n=s.slice(0,a).trim(),r=s.slice(a+1).trim();if(n)try{t[n]=decodeURIComponent(r)}catch{t[n]=r}}return t}function Ie(o){let e=String(o||"").trim().toLowerCase();return e==="free_only"||e==="free"||e==="free_and_custom"||e==="restricted"?"free_only":e==="custom"||e==="whitelist"||e==="allowlist"||e==="selected"?"custom":"all"}function Gt(o){let e=Array.isArray(o)?o:String(o||"").split(/[\n,，]+/).map(a=>a.trim()),t=[],s=new Set;for(let a of e){let n=String(a||"").trim();if(!n)continue;let r=n.toLowerCase();s.has(r)||(s.add(r),t.push(n))}return t}function le(o){let e=String(o||"").trim(),t=e.toLowerCase();for(let s of["global:","cn:","solo:","trae:"])if(t.startsWith(s))return e.slice(s.length);return e}function Sr(o,e){let t=String(o||"").trim().toLowerCase(),s=String(e||"").trim().toLowerCase();if(!t||!s)return!1;if(t==="*")return!0;let a=t.includes(":");if(t.endsWith("*")){let n=t.slice(0,-1);return s.startsWith(n)?!0:a?!1:le(s).toLowerCase().startsWith(n)}return t===s?!0:a?!1:le(s).toLowerCase()===t}function ie(o,e){return!Array.isArray(o)||o.length===0?!1:o.some(t=>Sr(t,e))}var je=class{constructor(e={}){this.dshHome=e.dshHome||process.env.DSH_HOME||Js.default.join(Lo.default.homedir(),".dsh"),this.configStore=e.configStore||null,this.filePath=Js.default.join(this.dshHome,".workbuddy2api-users.json"),this.users=new Map,this.byApiKey=new Map,this.sessions=new Map,this.rpmBuckets=new Map,this.loginFailures=new Map,this._load()}_load(){try{if(nt.default.existsSync(this.filePath)){let e=JSON.parse(nt.default.readFileSync(this.filePath,"utf8")),t=Array.isArray(e?.users)?e.users:[];for(let s of t){if(!s?.username)continue;let a=this._normalizeUser(s);this.users.set(a.username,a),a.apiKey&&this.byApiKey.set(a.apiKey,a)}}}catch{}this.users.has("admin")||this._initDefaultAdmin()}_normalizeUser(e){let t=e.role==="admin"?"admin":"user";return{id:e.id||`u_${Ce(6)}`,username:String(e.username).trim().toLowerCase(),passwordHash:e.passwordHash||"",salt:e.salt||Ce(16),role:t,apiKey:e.apiKey||jt(),disabled:!!e.disabled,createdAt:e.createdAt||new Date().toISOString(),dailyCreditLimit:Math.max(0,Number(e.dailyCreditLimit||0)||0),usedCreditToday:Math.max(0,Number(e.usedCreditToday||0)||0),lastCreditDay:e.lastCreditDay||ot(),rpm:Math.max(0,Number(e.rpm||0)||0),modelScope:t==="admin"?"all":Ie(e.modelScope||e.model_scope),allowedModels:t==="admin"?[]:Gt(e.allowedModels||e.allowed_models),apiOnly:t==="admin"?!1:!!(e.apiOnly||e.api_only)}}_initDefaultAdmin(){let e=this.configStore?this.configStore.getAll():{},t=Ce(16),s=e.webPassword||"",a={id:"u_admin",username:"admin",passwordHash:s?gt(s,t):"",salt:t,role:"admin",apiKey:e.apiKey||jt(),disabled:!1,createdAt:new Date().toISOString(),dailyCreditLimit:0,usedCreditToday:0,lastCreditDay:ot(),rpm:0};this.users.set("admin",a),this.byApiKey.set(a.apiKey,a),this._save()}_save(){try{nt.default.existsSync(this.dshHome)||nt.default.mkdirSync(this.dshHome,{recursive:!0});let e={users:[...this.users.values()]};nt.default.writeFileSync(this.filePath,JSON.stringify(e,null,2),{mode:384})}catch{}}hasWebPassword(){let e=this.configStore?.get("webPassword"),t=this.users.get("admin");return!!(e&&e.length>0||t?.passwordHash)}setAdminPassword(e=""){let t=this.users.get("admin")||this._normalizeUser({username:"admin",role:"admin",id:"u_admin"});return e?(t.salt=Ce(16),t.passwordHash=gt(e,t.salt)):t.passwordHash="",this.users.set("admin",t),this.configStore&&this.configStore.update({webPassword:e}),this._save(),{hasPassword:!!e}}listUsers(){let e=ot();return[...this.users.values()].map(t=>{let s=t.lastCreditDay===e?t.usedCreditToday:0;return{id:t.id,username:t.username,role:t.role,apiKey:t.apiKey,disabled:t.disabled,createdAt:t.createdAt,dailyCreditLimit:t.dailyCreditLimit,usedCreditToday:Number(s.toFixed(2)),rpm:t.rpm,modelScope:t.role==="admin"?"all":Ie(t.modelScope),allowedModels:t.role==="admin"?[]:Gt(t.allowedModels),apiOnly:t.role==="admin"?!1:!!t.apiOnly}})}authenticate(e,t,s="127.0.0.1"){let a=Date.now(),n=this.loginFailures.get(s);if(n&&n.lockedUntil>a){let p=Math.ceil((n.lockedUntil-a)/1e3);throw new Error(`\u5C1D\u8BD5\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7 ${p} \u79D2\u540E\u518D\u8BD5`)}let r=String(e||"").trim().toLowerCase(),l=this.users.get(r);if(!l)throw this._recordLoginFail(s),new Error("\u7528\u6237\u540D\u6216\u5BC6\u7801\u9519\u8BEF");if(l.disabled)throw new Error("\u8D26\u53F7\u5DF2\u88AB\u7BA1\u7406\u5458\u7981\u7528");if(l.apiOnly)throw new Error("\u8BE5\u5BC6\u94A5\u4EC5\u9650 API \u8C03\u7528\uFF0C\u7981\u6B62\u767B\u5F55 Web \u63A7\u5236\u53F0");let c=this.configStore?.get("webPassword")||"",d=r==="admin"&&!l.passwordHash&&!c;if(d||(r==="admin"&&c&&t===c?d=!0:l.passwordHash&&(d=gt(t||"",l.salt)===l.passwordHash)),!d)throw this._recordLoginFail(s),new Error("\u7528\u6237\u540D\u6216\u5BC6\u7801\u9519\u8BEF");this.loginFailures.delete(s);let u=Ce(24);if(this.sessions.set(u,{username:l.username,userId:l.id,role:l.role,expiresAt:a+Ar}),this.sessions.size>1e3)for(let[p,h]of this.sessions.entries())h.expiresAt<a&&this.sessions.delete(p);return{token:u,user:this._sanitizeUser(l)}}_recordLoginFail(e){let t=Date.now(),s=this.loginFailures.get(e)||{count:0,lockedUntil:0};s.count+=1,s.count>=6&&(s.lockedUntil=t+300*1e3,s.count=0),this.loginFailures.set(e,s)}_sanitizeUser(e){let t=ot();return{id:e.id,username:e.username,role:e.role,apiKey:e.apiKey,disabled:e.disabled,dailyCreditLimit:e.dailyCreditLimit,usedCreditToday:e.lastCreditDay===t?e.usedCreditToday:0,rpm:e.rpm,modelScope:e.role==="admin"?"all":Ie(e.modelScope),allowedModels:e.role==="admin"?[]:Gt(e.allowedModels),apiOnly:e.role==="admin"?!1:!!e.apiOnly}}getSessionUser(e){let s=Po(e)[Ks]||e?.headers?.["x-session-token"]||"";if(!s)return null;let a=this.sessions.get(s);if(!a)return null;if(a.expiresAt<Date.now())return this.sessions.delete(s),null;let n=this.users.get(a.username);return!n||n.disabled?null:this._sanitizeUser(n)}logout(e){let s=Po(e)[Ks]||e?.headers?.["x-session-token"]||"";s&&this.sessions.delete(s)}checkWebAuth(e){if(!this.hasWebPassword()){let s=this.users.get("admin");return{ok:!0,user:s?this._sanitizeUser(s):{id:"u_admin",username:"admin",role:"admin"}}}let t=this.getSessionUser(e);return t?{ok:!0,user:t}:{ok:!1,user:null}}createUser({username:e,password:t,role:s="user",dailyCreditLimit:a=0,rpm:n=0,modelScope:r="all",model_scope:l,allowedModels:c=[],allowed_models:i,apiOnly:d=!1,api_only:u}){let p=String(e||"").trim().toLowerCase();if(!p||p.length<2||!/^[a-z0-9_.-]+$/.test(p))throw new Error("\u7528\u6237\u540D\u683C\u5F0F\u975E\u6CD5 (\u4EC5\u9650 2 \u4F4D\u4EE5\u4E0A\u5B57\u6BCD/\u6570\u5B57/._-)");if(this.users.has(p))throw new Error(`\u7528\u6237\u540D ${p} \u5DF2\u5B58\u5728`);if(!t||String(t).length<4)throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11 4 \u4F4D");let h=s==="admin"?"admin":"user",k=Ie(r||l),b=!!(d??u);if(h==="admin"&&k!=="all")throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u9ED8\u8BA4\u62E5\u6709\u5168\u90E8\u6A21\u578B\u6743\u9650\uFF0C\u4E0D\u80FD\u9650\u5236\u6A21\u578B\u8303\u56F4");if(h==="admin"&&b)throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u4E0D\u80FD\u8BBE\u4E3A\u7EAF API \u7981\u6B62\u767B\u5F55\u6A21\u5F0F");let v=Ce(16),I=this._normalizeUser({id:`u_${Ce(6)}`,username:p,passwordHash:gt(t,v),salt:v,role:h,apiKey:jt(),dailyCreditLimit:a,rpm:n,modelScope:h==="admin"?"all":k,allowedModels:h==="admin"?[]:c?.length?c:i,apiOnly:h==="admin"?!1:b});return this.users.set(p,I),this.byApiKey.set(I.apiKey,I),this._save(),this._sanitizeUser(I)}toggleUser(e,t){let s=this.users.get(String(e||"").toLowerCase());if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(s.username==="admin")throw new Error("\u4E0D\u80FD\u7981\u7528\u9ED8\u8BA4\u7BA1\u7406\u5458");return s.disabled=t!==void 0?!!t:!s.disabled,this._save(),this._sanitizeUser(s)}setUserRole(e,t){let s=this.users.get(String(e||"").toLowerCase());if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(s.username==="admin")throw new Error("\u4E0D\u80FD\u4FEE\u6539\u9ED8\u8BA4\u7BA1\u7406\u5458\u89D2\u8272");return s.role=t==="admin"?"admin":"user",this._save(),this._sanitizeUser(s)}setUserQuota(e,t,s){let a=this.users.get(String(e||"").toLowerCase());if(!a)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");return a.dailyCreditLimit=Math.max(0,Number(t||0)||0),a.rpm=Math.max(0,Number(s||0)||0),this._save(),this._sanitizeUser(a)}setUserPermissions(e,{modelScope:t,model_scope:s,allowedModels:a,allowed_models:n,apiOnly:r,api_only:l}={}){let c=this.users.get(String(e||"").toLowerCase());if(!c)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");let i=Ie(t!==void 0?t:s);if(c.role==="admin"&&i!=="all")throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u9ED8\u8BA4\u62E5\u6709\u5168\u90E8\u6A21\u578B\u6743\u9650\uFF0C\u4E0D\u80FD\u9650\u5236\u6A21\u578B\u8303\u56F4");let d=r!==void 0?r:l;if(c.role==="admin"&&d)throw new Error("\u7BA1\u7406\u5458\u8D26\u53F7\u4E0D\u80FD\u8BBE\u4E3A\u7EAF API \u7981\u6B62\u767B\u5F55\u6A21\u5F0F");c.modelScope=c.role==="admin"?"all":i;let u=a!==void 0?a:n;return u!==void 0&&(c.allowedModels=c.role==="admin"?[]:Gt(u)),d!==void 0&&(c.apiOnly=c.role==="admin"?!1:!!d),this._save(),this._sanitizeUser(c)}resetUserPassword(e,t){let s=this.users.get(String(e||"").toLowerCase());if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(!t||String(t).length<4)throw new Error("\u5BC6\u7801\u957F\u5EA6\u81F3\u5C11 4 \u4F4D");return s.salt=Ce(16),s.passwordHash=gt(t,s.salt),this._save(),this._sanitizeUser(s)}resetUserApiKey(e){let t=this.users.get(String(e||"").toLowerCase());if(!t)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");return this.byApiKey.delete(t.apiKey),t.apiKey=jt(),this.byApiKey.set(t.apiKey,t),this._save(),this._sanitizeUser(t)}deleteUser(e){let t=String(e||"").toLowerCase(),s=this.users.get(t);if(!s)throw new Error("\u7528\u6237\u4E0D\u5B58\u5728");if(s.username==="admin")throw new Error("\u4E0D\u80FD\u5220\u9664\u9ED8\u8BA4\u7BA1\u7406\u5458");return this.users.delete(t),this.byApiKey.delete(s.apiKey),this._save(),!0}verifyApiRequest(e,t=""){let s=String(e||"").trim(),a=!!(t&&t.trim());if(!s)return a?{ok:!1,status:401,message:"Invalid or missing gateway API key"}:{ok:!0,user:null};if(a&&s===t.trim())return{ok:!0,user:this.users.get("admin")||null};let n=this.byApiKey.get(s);if(!n)return s.startsWith("sk-wb2a-")||this.users.size>1?{ok:!1,status:401,message:"Invalid gateway API key"}:a?{ok:!1,status:401,message:"Invalid gateway API key"}:{ok:!0,user:null};if(n.disabled)return{ok:!1,status:403,message:`User account ${n.username} is disabled`};let r=ot();if(n.lastCreditDay!==r&&(n.lastCreditDay=r,n.usedCreditToday=0),n.dailyCreditLimit>0&&n.usedCreditToday>=n.dailyCreditLimit)return{ok:!1,status:429,message:`Daily credit quota exceeded (${n.usedCreditToday.toFixed(2)} / ${n.dailyCreditLimit})`};if(n.rpm>0){let l=Date.now(),c=this.rpmBuckets.get(s);if(!c||l-c.windowStart>=6e4)this.rpmBuckets.set(s,{windowStart:l,count:1});else{if(c.count>=n.rpm)return{ok:!1,status:429,message:`Rate limit exceeded (RPM ${n.rpm})`};c.count+=1}}return{ok:!0,user:n}}deductUserCredit(e,t=0){if(!e?.username||!(t>0))return;let s=this.users.get(e.username);if(!s)return;let a=ot();s.lastCreditDay!==a&&(s.lastCreditDay=a,s.usedCreditToday=0),s.usedCreditToday=Number((s.usedCreditToday+t).toFixed(4)),this._save()}static get cookieName(){return Ks}};async function Do(o,e,t={},s=!1,a=void 0){let r=String(t.model||"").replace(/^(cn:|global:|solo:|trae:)/i,"").trim()||(s?"hunyuan-image-v2.0-general-edit":"hunyuan-image-v3.0"),l=r.toLowerCase(),c=String(t.size||"1024x1024").trim()||"1024x1024",i=Math.max(1,Number(t.n||1)||1),d={model:r,prompt:String(t.prompt||""),size:c,n:i},u=l.startsWith("hunyuan-"),p=l.startsWith("gemini-");!u&&!p?(d.response_format=t.response_format||"b64_json",t.quality&&(d.quality=t.quality),t.style&&(d.style=t.style),t.background&&(d.background=t.background)):u&&(t.footnote!==void 0&&(d.footnote=t.footnote),t.revise!==void 0&&(d.revise=t.revise)),Array.isArray(t.image)&&t.image.length>0?d.image=t.image.length===1?t.image[0]:t.image:typeof t.image=="string"&&t.image.trim()&&(d.image=t.image.trim()),t.input_fidelity&&(d.input_fidelity=t.input_fidelity);let h=s?"/v2/images/edits":"/v2/images/generations",k=[o.getChatBase(e)],b=o.getBillingBase(e);b&&!k.includes(b)&&k.push(b);let v=o.buildHeaders(e,!0);v.Accept="application/json",v["Content-Type"]="application/json";for(let I=0;I<k.length;I++){let A=`${k[I]}${h}`,D=await o._fetchForAccount(e,A,{method:"POST",headers:v,body:JSON.stringify(d),signal:a||AbortSignal.timeout(12e4)});if(D.status===404&&I<k.length-1)continue;let C=await D.text().catch(()=>"");if(!D.ok)return{ok:!1,status:D.status,kind:o.classifyError(D.status,C),message:C||`HTTP ${D.status}`};let M={};try{M=JSON.parse(C)}catch(g){return{ok:!1,status:502,kind:o.classifyError(502,C),message:`Invalid upstream image JSON: ${g.message}`}}if(M&&typeof M.code=="number"){if(M.code!==0)return{ok:!1,status:502,kind:o.classifyError(400,M.msg||C),message:`Upstream image error (code ${M.code}): ${M.msg||"unknown"}`};let g=M.data||{},m=Array.isArray(g.data)?g.data:Array.isArray(M.data)?M.data:[];return{ok:!0,status:200,created:g.created||Math.floor(Date.now()/1e3),data:m,usage:g.usage||{}}}let R=Array.isArray(M.data)?M.data:[];return{ok:!0,status:200,created:M.created||Math.floor(Date.now()/1e3),data:R,usage:M.usage||{}}}return{ok:!1,status:404,kind:o.classifyError(404,""),message:"Upstream image endpoint not found"}}var Ir=new Set(["hy4flash-free","hy4free","hy4-free","hunyuan-free","hunyuan4-free","hy4","hy4free-preview","hy3","hy3free","hy3-free","hunyuan3-free","hy3-preview","hy4flash-exp1","hy4flash-exp2","hy4flash-exp3","hy4flash-exp4"]),Er=new Set(["auto-free","free","free-auto","auto_free"]),Mr=new Set(["deepseek-v4.1-flash","deepseek-v4-flash","deepseek-chat","deepseek-reasoner","glm-4-flash"]),Rr=new Set(["deepseek-v4.1-flash-sg"]);function Oo(o){let e=String(o||"").trim().toLowerCase();if(!e)return{realm:"cn",bare:"",hasExplicitPrefix:!1};if(e.startsWith("global:"))return{realm:"global",bare:e.slice(7),hasExplicitPrefix:!0};if(e.startsWith("cn:"))return{realm:"cn",bare:e.slice(3),hasExplicitPrefix:!0};let t=le(e).toLowerCase();return t.endsWith("-sg")?{realm:"global",bare:t,hasExplicitPrefix:!1}:{realm:"cn",bare:t,hasExplicitPrefix:!1}}function No(o){let e=String(o||"").trim().toLowerCase();if(!e)return!1;let t=le(e).toLowerCase();return!!(Ir.has(t)||e.startsWith("global:")&&(t==="deepseek-v4.1-flash"||t==="quick-answer"))}function rt(o){return Er.has(String(o||"").trim().toLowerCase())}function zt(o){let e=le(o).toLowerCase();return e.startsWith("kling")||e.startsWith("keling")||e.includes("kling")||e.includes("keling")||e.includes("\u53EF\u7075")||e.includes("minimax-video")||e.includes("hailuo")||e.includes("\u6D77\u87BA")||e.endsWith("-video")||e.includes("video-v")||e.includes("video-h")}function qt(o){let e=le(o).toLowerCase();return e.startsWith("hunyuan-image")||e.startsWith("dall-e")||e.startsWith("gpt-image")||e.includes("image-edit")||e.includes("text-to-image")}function Ge(o,e,t=25*1024*1024){return new Promise(s=>{let a=[],n=0,r=!1;o.on("data",l=>{if(!r){if(n+=l.length,n>t){r=!0,e.headersSent||(e.writeHead(413,{"Content-Type":"application/json"}),e.end(JSON.stringify({error:{message:"Request entity too large",type:"invalid_request_error"}}))),s(null);return}a.push(l)}}),o.on("end",()=>{if(r)return;let l=Buffer.concat(a).toString("utf8").trim();if(!l){s({});return}try{s(JSON.parse(l))}catch{e.headersSent||(e.writeHead(400,{"Content-Type":"application/json"}),e.end(JSON.stringify({error:{message:"Invalid JSON request body",type:"invalid_request_error"}}))),s(null)}}),o.on("error",()=>{r||(r=!0,s(null))})})}function G(o,e,t){o.writableEnded||(o.headersSent||o.writeHead(e,{"Content-Type":"application/json; charset=utf-8"}),o.end(JSON.stringify(t)))}var Kt=class{constructor(e,t,s,a={}){this.scheduler=e,this.client=t,this.ledger=s,this.configStore=a.configStore||null,this.preferredPort=a.port??this.configStore?.get("gatewayPort")??7863,this.apiKey=a.apiKey||"",this.modelAliases={...ve,...a.aliases||{}},this.enabledModels=new Set(a.enabledModels||[]),this.dashboardHandler=a.dashboardHandler||null,this.portalHandler=a.portalHandler||null,this.pluginRouterHandler=a.pluginRouterHandler||null,this.userManager=a.userManager||null,this.alertManager=a.alertManager||null,this.discoveredModels=[],this.lastModelFetchAt=0,this.videoTaskAccountMap=new Map,this.observedPaidModels=new Set(Array.isArray(this.configStore?.get("observedPaidModels"))?this.configStore.get("observedPaidModels").map(n=>String(n||"").trim().toLowerCase()).filter(Boolean):[]),this.server=null,this.actualPort=null,this.startedAt=Date.now()}isPaidModelOverride(e){let t=String(e||"").trim().toLowerCase();if(!t)return!1;let{realm:s,bare:a,hasExplicitPrefix:n}=Oo(t);if(s==="cn"&&Mr.has(a))return!0;if(s==="global"&&Rr.has(a)){let r=this.discoveredModels.find(l=>String(l.id||"").toLowerCase()===`global:${a}`);if(!r||!r.isFree)return!0}return!!(this.observedPaidModels.has(t)||this.observedPaidModels.has(`${s}:${a}`)||!n&&this.observedPaidModels.has(a))}isCatalogPaid(e){let t=String(e||"").trim().toLowerCase();if(!t)return!1;let s=this.discoveredModels.find(a=>String(a.id||"").toLowerCase()===t);return!!(s&&s.isFree===!1)}markObservedPaidModel(e,t=0){let s=String(e||"").trim().toLowerCase();if(!s||rt(s))return;let a=s.startsWith("global:")||s.startsWith("cn:"),{realm:n,bare:r}=Oo(s),l=a?s:`${n}:${r}`;if(l&&!this.observedPaidModels.has(l)&&(this.observedPaidModels.add(l),console.warn(`[smart-free-guard] \u68C0\u6D4B\u5230\u6A21\u578B ${l} \u5B9E\u9645\u6263\u8D39 (credit=${t})\uFF0C\u81EA\u52A8\u4ECE\u514D\u8D39\u6A21\u578B\u6E05\u5355\u964D\u7EA7\u4E3A\u6536\u8D39\u6A21\u578B`),this.configStore))try{this.configStore.update({observedPaidModels:[...this.observedPaidModels]})}catch{}}setDashboardHandler(e){this.dashboardHandler=e}setPortalHandler(e){this.portalHandler=e}setPluginRouterHandler(e){this.pluginRouterHandler=e}_getRuntimeConfig(){let e=this.configStore?this.configStore.getAll():{};return{apiKey:e.apiKey??this.apiKey??"",aliases:{...ve,...this.modelAliases||{},...e.aliases||{}},modelRoutes:e.modelRoutes&&typeof e.modelRoutes=="object"?e.modelRoutes:{},autoFreeEnabled:e.autoFreeEnabled!==!1,portalAsHome:!!e.portalAsHome,enabledModels:Array.isArray(e.enabledModels)?e.enabledModels:[...this.enabledModels],freeModels:Array.isArray(e.freeModels)&&e.freeModels.length>0?e.freeModels:["global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:quick-answer","global:hy4free","cn:hy4free"],promptMode:e.promptMode||"none",promptText:e.promptText||"",streamIdleTimeoutMs:Math.max(1e4,Number(e.streamIdleTimeoutMs||9e4)),ipWhitelist:e.ipWhitelist||{enabled:!1,allowedIPs:[],allowLocalhost:!0}}}getFreeRealmsForModel(e,t=null){let s=String(e||"").trim();if(!s||/^(cn|global|solo|trae):/i.test(s))return[];let a=le(s),n=t||this.getModelCatalogMap(),r=[];for(let l of["global","cn"]){let c=n.get(`${l}:${a}`);c&&c.isFree&&!this.isPaidModelOverride(`${l}:${a}`)&&r.push(l)}return r}getModelCatalogMap(){let e=new Map;for(let t of this.getMergedModels(!0))e.set(t.id,t),t.bareId&&!e.has(t.bareId)&&e.set(t.bareId,t);return e}_extractProvidedApiKey(e,t){let s=String(e.headers.authorization||""),a=s.toLowerCase().startsWith("bearer ")?s.slice(7).trim():"",n=String(e.headers["x-api-key"]||"").trim(),r=t.searchParams.get("key")||"";return a||n||r||""}checkAuth(e,t){let{apiKey:s}=this._getRuntimeConfig(),a=this._extractProvidedApiKey(e,t);if(this.userManager){let n=this.userManager.verifyApiRequest(a,s);return e._wbUser=n.user||null,n.ok?!0:(e._authError={status:n.status||401,message:n.message},!1)}return s?a===s:!0}getFreeModelCandidates(){let{freeModels:e,modelRoutes:t}=this._getRuntimeConfig(),s=this.scheduler.store.getAll().filter(c=>!this.scheduler.isAccountUnavailable(c)),a=new Set(s.map(c=>c.auth?.realm||"cn")),n=[...Array.isArray(e)?e:[],...Array.isArray(t["auto-free"])?t["auto-free"]:[],...Array.isArray(t.free)?t.free:[],...this.discoveredModels.filter(c=>c.isFree&&!this.isPaidModelOverride(c.id)).map(c=>c.id),"global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:quick-answer","global:hy4free","cn:hy4free"],r=[],l=new Set;for(let c of n){let i=String(c||"").trim();!i||l.has(i)||this.isPaidModelOverride(i)||this.isCatalogPaid(i)||(l.add(i),r.push(i))}return this.sortCandidatesByHealth(r,a)}getPaidFallbackCandidates(){let{enabledModels:e}=this._getRuntimeConfig(),t=e.length>0?new Set(e):null,s=this.getModelCatalogMap(),a=["global:hy4flash","cn:hy4flash","cn:hunyuan-2.0-thinking","global:gpt-6-luna","global:glm-5.3-flash","cn:glm-5.3-flash","global:minimax-m3.1-flash","cn:minimax-m3.1-flash","global:deepseek-v4.1-flash-sg","cn:deepseek-v4.1-flash","cn:hy4std","global:hy4std"],n=this.discoveredModels.filter(c=>c&&!c.isFree&&c.multiplier>0&&!zt(c.id)&&!qt(c.id)).sort((c,i)=>Number(c.multiplier||99)-Number(i.multiplier||99)).map(c=>c.id),r=[],l=new Set;for(let c of[...a,...n]){let i=String(c||"").trim();if(!i||l.has(i))continue;let d=s.get(i);d&&d.isFree||t&&!t.has(i)&&!a.includes(i)||(l.add(i),r.push(i))}return this.sortCandidatesByHealth(r)}combineFreeAndPaidCandidates(e=[],t=[]){let s=this.scheduler.store.getAll().filter(d=>!this.scheduler.isAccountUnavailable(d)),a=d=>{let u=[],p=[];for(let h of d){if(this.scheduler.isRouteModelCooling(h)){p.push(h);continue}let k=h.startsWith("global:")?"global":h.startsWith("cn:")?"cn":null,b=h.replace(/^(cn:|global:|solo:|trae:)/i,"");s.some(I=>{let A=I.auth?.realm==="global"?"global":"cn";return k&&A!==k?!1:!this.scheduler.isCoolingDown(I.account.uid,b)})?u.push(h):p.push(h)}return{healthy:u,rest:p}},n=a(e),r=a(t),l=[...n.healthy,...r.healthy,...n.rest,...r.rest],c=[],i=new Set;for(let d of l)d&&!i.has(d)&&(i.add(d),c.push(d));return c}sortCandidatesByHealth(e=[],t=null){let s=[],a=[],n=[],r=this.scheduler.store.getAll().filter(c=>!this.scheduler.isAccountUnavailable(c)),l=t||new Set(r.map(c=>c.auth?.realm||"cn"));for(let c of e){if(this.scheduler.isRouteModelCooling(c)){n.push(c);continue}let i=c.startsWith("global:")?"global":c.startsWith("cn:")?"cn":null,d=c.replace(/^(cn:|global:|solo:|trae:)/i,"");r.some(p=>{let h=p.auth?.realm||"cn";return i&&h!==i?!1:!this.scheduler.isCoolingDown(p.account.uid,d)})?s.push(c):!i||l.size===0||l.has(i)?a.push(c):n.push(c)}return[...s,...a,...n]}resolveModelCandidates(e,t={}){let{aliases:s,modelRoutes:a}=this._getRuntimeConfig(),n=t.allowPaidFallback!==!1,r=String(e||"auto-free").trim()||"auto-free",l=new Set;for(;s[r]&&!l.has(r);)l.add(r),r=s[r];let c=r.toLowerCase();if(c==="auto-free"||c==="free"||c==="auto"||c==="default-model"){let d=this.getFreeModelCandidates(),u=d.length>0?d:["global:hy4flash-free","cn:hy4flash-free","global:deepseek-v4.1-flash","global:hy4free","cn:hy4free"];return n?this.combineFreeAndPaidCandidates(u,this.getPaidFallbackCandidates()):u}if(Array.isArray(a[r])&&a[r].length>0)return this.sortCandidatesByHealth([...a[r]]);let i=r.replace(/^(cn:|global:)/i,"").toLowerCase();if(["hy4free","hy4-free","hunyuan-free","hunyuan4-free"].includes(i)){let d=r.startsWith("cn:")?["cn:hy4free","cn:hy4flash-free","cn:hy4flash-exp1","cn:hy4flash-exp2","cn:hy4flash-exp3","global:hy4free"]:["global:hy4free","global:hy4flash-free","cn:hy4free","cn:hy4flash-free","cn:hy4flash-exp1","cn:hy4flash-exp2"];return this.sortCandidatesByHealth(d)}return r.toLowerCase()==="deepseek-v4.1-flash"?n?this.combineFreeAndPaidCandidates(["global:deepseek-v4.1-flash"],["global:deepseek-v4.1-flash-sg","cn:deepseek-v4.1-flash"]):["global:deepseek-v4.1-flash"]:[r]}resolveModel(e){return this.resolveModelCandidates(e)[0]||"global:hy4free"}applyPromptMode(e){if(!Array.isArray(e.messages))return;let{promptMode:t,promptText:s}=this._getRuntimeConfig();if((t==="none"||t==="passthrough"||t==="append")&&this.scheduler.degradeGate?.active()){let a=e.messages.filter(n=>n?.role!=="system"&&n?.role!=="developer");e.messages=[{role:"system",content:Ht},...a];return}if(!(!t||t==="none"||t==="passthrough"||!s)){if(t==="replace"||t==="custom"){let a=e.messages.filter(n=>n?.role!=="system"&&n?.role!=="developer");e.messages=[{role:"system",content:s},...a];return}if(t==="append"){let a=0;for(;a<e.messages.length;){let r=String(e.messages[a]?.role||"").toLowerCase();if(r!=="system"&&r!=="developer")break;a++}let n=[...e.messages];n.splice(a,0,{role:"system",content:s}),e.messages=n}}}async refreshDiscoveredModels(){let e=this.scheduler.store.getAll().filter(r=>!r.disabled),t=e.find(r=>r.auth?.realm!=="global"),s=e.find(r=>r.auth?.realm==="global"),a=[t,s].filter(Boolean);if(a.length===0)return this.getMergedModels(!0);let n=new Map;for(let r of a)try{let l=await this.client.fetchModels(r);for(let c of l)c?.id&&!n.has(c.id)&&n.set(c.id,c)}catch(l){console.warn(`[loopback] \u52A8\u6001\u62C9\u53D6 ${r.auth?.realm} \u6A21\u578B\u76EE\u5F55\u5931\u8D25:`,l.message)}return n.size>0&&(this.discoveredModels=[...n.values()],this.lastModelFetchAt=Date.now()),this.getMergedModels(!0)}getMergedModels(e=!1){let{enabledModels:t}=this._getRuntimeConfig(),s=t.length>0?new Set(t):null,a=new Map;for(let r of Ma)a.set(r.id,{...r,source:"static"});for(let r of this.discoveredModels){let l=a.get(r.id);l?a.set(r.id,{...l,name:r.name||l.name,description:r.description||l.description,credits:r.credits||l.credits,rate:r.rate&&r.rate!=="-"?r.rate:l.rate,multiplier:r.multiplier??l.multiplier,isFree:r.isFree??l.isFree,badge:r.badge||l.badge,vendor:r.vendor||l.vendor,tags:r.tags?.length?r.tags:l.tags,supportsImages:r.supportsImages??l.supportsImages,supportsReasoning:r.supportsReasoning??l.supportsReasoning,supportsToolCall:r.supportsToolCall??l.supportsToolCall,onlyReasoning:r.onlyReasoning??l.onlyReasoning,supportedEfforts:r.supportedEfforts?.length?r.supportedEfforts:l.supportedEfforts,defaultEffort:r.defaultEffort||l.defaultEffort,contextWindow:r.contextWindow||l.contextWindow,maxTokens:r.maxTokens||l.maxTokens,source:"upstream"}):a.set(r.id,{...r,badge:r.badge||"\u65B0\u53D1\u73B0",source:"discovered"})}let n=[...a.values()];return!e&&s&&(n=n.filter(r=>s.has(r.id))),n.map(r=>this.isPaidModelOverride(r.id)&&r.isFree?{...r,isFree:!1,credits:r.credits&&!/^x?0(\.0+)?$/i.test(String(r.credits).trim())?r.credits:"paid",rate:r.rate&&!/^x?0(\.0+)?$/i.test(String(r.rate).trim())?r.rate:"\u6536\u8D39"}:r)}getModelsList(e=!1,t=!1){let{aliases:s,modelRoutes:a,autoFreeEnabled:n}=this._getRuntimeConfig(),r=(i,d=null)=>{let u=d||i.id,p=i.rate&&i.rate!=="-"&&i.rate!=="\u89C6\u9891"?`[${i.rate} credit] `:"";return{id:u,object:"model",created:1726e6,owned_by:i.source==="discovered"||i.source==="upstream"?"workbuddy-upstream":"workbuddy2api",permission:[],root:i.id,parent:d?i.id:null,name:i.name,description:`${p}${i.description||i.name||""}`.trim(),credits:i.credits||i.rate||"",multiplier:i.multiplier??null,is_free:!!i.isFree,billing_rate:i.rate||"-",badge:i.badge||null,vendor:i.vendor||"",tags:i.tags||[],realm:i.realm,context_length:i.contextWindow,max_output_tokens:i.maxTokens,max_tokens:i.maxTokens,multimodal:i.supportsImages,supports_images:!!i.supportsImages,supports_reasoning:!!i.supportsReasoning,supports_tool_call:!!(i.supportsToolCall??!0),only_reasoning:!!i.onlyReasoning,supported_efforts:i.supportedEfforts||[],reasoning_supported_efforts:i.supportedEfforts||[],reasoning_default_effort:i.defaultEffort||"",...typeof i.canDisableThinking=="boolean"?{can_disable_thinking:i.canDisableThinking}:{},source:i.source}},l=this.getMergedModels(e),c=l.map(i=>r(i));if(t){let i=new Set(c.map(d=>d.id));for(let d of l)d.bareId&&!i.has(d.bareId)&&(i.add(d.bareId),c.push(r(d,d.bareId)))}if(n){let d=`[x0.00 credit] \u667A\u80FD\u514D\u8D39\u6A21\u578B\u81EA\u52A8\u8DEF\u7531\u6C60 (\u4F18\u5148: ${this.getFreeModelCandidates().slice(0,5).join(" -> ")})`;for(let u of["auto-free","free"])c.some(p=>p.id===u)||c.push({id:u,name:u==="auto-free"?"Auto Free (\u667A\u80FD\u514D\u8D39\u6A21\u578B\u8DEF\u7531\u6C60)":"Free (\u667A\u80FD\u514D\u8D39\u8DEF\u7531\u522B\u540D)",description:d,object:"model",created:17536e5,owned_by:"system",credits:"x0.00",multiplier:0,is_free:!0,billing_rate:"x0.00",context_length:131072,max_output_tokens:16384,supports_reasoning:!0,supports_tool_call:!0})}for(let[i,d]of Object.entries(a))i==="auto-free"||i==="free"||!Array.isArray(d)||d.length===0||c.some(u=>u.id===i)||c.push({id:i,name:`${i} (\u81EA\u5B9A\u4E49\u6A21\u578B\u6545\u969C\u8F6C\u79FB\u7EC4)`,description:`\u6545\u969C\u8F6C\u79FB\u961F\u5217: ${d.join(" -> ")}`,object:"model",created:17536e5,owned_by:"workbuddy2api-route",supports_tool_call:!0});for(let[i,d]of Object.entries(s))c.some(u=>u.id===i)||c.push({id:i,object:"model",created:1726e6,owned_by:"workbuddy2api-alias",permission:[],root:d,parent:d});return c}_isUserRestricted(e){if(!e||e.role==="admin")return!1;let t=Ie(e.modelScope);return t==="free_only"||t==="custom"}_isFreeImplicitlyAllowed(e){return!e||e.role==="admin"?!0:Ie(e.modelScope)==="free_only"}_isConcreteCandidateFree(e,t=null){let s=String(e||"").trim();if(!s||this.isPaidModelOverride(s)||this.isCatalogPaid(s))return!1;if(No(s))return!0;let a=t||this.getModelCatalogMap(),n=le(s),r=a.get(s)||a.get(n);return!!(r&&r.isFree)}_isConcreteCandidateAllowed(e,t,s=null){if(!this._isUserRestricted(e))return!0;let a=String(t||"").trim();return a?ie(e.allowedModels,a)?!0:!this._isFreeImplicitlyAllowed(e)||zt(a)||qt(a)||le(a).toLowerCase()==="dsh"||le(a).toLowerCase()==="deepseek-harness"?!1:this._isConcreteCandidateFree(a,s):!1}isUserModelAllowed(e,t,s=null){if(!this._isUserRestricted(e))return!0;let a=String(t||"").trim();if(!a)return!1;if(ie(e.allowedModels,a))return rt(a)?this.filterAllowedCandidates(e,a,this.getFreeModelCandidates(),s).length>0:!0;if(rt(a))return this._isFreeImplicitlyAllowed(e)?this.filterAllowedCandidates(e,a,this.getFreeModelCandidates(),s).length>0:!1;if(this._isFreeImplicitlyAllowed(e)&&!this.isPaidModelOverride(a)&&No(a))return!0;let n=le(a).toLowerCase();if(zt(a)||qt(a)||n==="dsh"||n==="deepseek-harness")return!1;let{aliases:r,modelRoutes:l}=this._getRuntimeConfig(),c=a,i=new Set;for(;r[c]&&!i.has(c);)i.add(c),c=r[c];return ie(e.allowedModels,c)?!0:Array.isArray(l[c])&&l[c].length>0?this.filterAllowedCandidates(e,a,l[c],s).length>0:this._isFreeImplicitlyAllowed(e)&&this._isConcreteCandidateFree(c,s)}filterAllowedCandidates(e,t,s=[],a=null){if(!this._isUserRestricted(e))return s;let n=ie(e.allowedModels,t),r=[],l=new Set;for(let c of s){let i=String(c||"").trim();if(!i||l.has(i))continue;let d=this._isConcreteCandidateAllowed(e,i,a);if(!d&&n){let u=String(t||"").trim().toLowerCase();(!rt(t)&&u!==""&&u!=="auto"&&u!=="default-model"||this._isConcreteCandidateFree(i,a))&&(d=!0)}d&&(l.add(i),r.push(i))}return r}isModelUnusableForPool(e){let t=String(e||"").trim();if(!t||rt(t))return!1;let s=t.toLowerCase(),a="",n=t;s.startsWith("global:")?(a="global",n=t.slice(7)):s.startsWith("cn:")&&(a="cn",n=t.slice(3));let r=this.scheduler?.store?.getAll?.()||[];if(r.length===0)return!1;let l=Date.now(),c=0,i=0;for(let d of r){if(d.disabled||d.manualDisabled)continue;let u=d.auth?.realm==="global"?"global":"cn";if(a&&u!==a)continue;c++;let p=this.scheduler?.modelBreakers?.get(`${d.account.uid}::${n}`);if(p&&p.cooldownUntil>l){let h=String(p.reason||p.kind||"").toLowerCase();(h.includes("11102")||h.includes("not available")||h.includes("not supported")||h.includes("not_found"))&&i++}}return c===0||i>=c}isModelEntryAllowedForUser(e,t,s=null){if(!this._isUserRestricted(e))return!0;let a=String(t?.id||"").trim();return!a||this.isModelUnusableForPool(a)?!1:zt(a)||qt(a)||le(a).toLowerCase()==="dsh"?ie(e.allowedModels,a):t?.owned_by==="workbuddy2api-alias"||t?.owned_by==="workbuddy2api-route"?ie(e.allowedModels,a):this._isFreeImplicitlyAllowed(e)&&t?.is_free?!0:this.isUserModelAllowed(e,a,s)}getPublicStatusSnapshot(){let e=this.scheduler.store.getAll(),t=this.scheduler.getCountsDetailed(),s=this.scheduler.getCountsDetailed("cn"),a=this.scheduler.getCountsDetailed("global"),n=this.ledger.getStats(this.getModelCatalogMap()),r=0;for(let l of e){let c=typeof l.balance?.remain=="number"?l.balance.remain:typeof l.remainCredits=="number"?l.remainCredits:0;r+=c}return{status:t.healthy>0?"ok":"degraded",service:"dsh-workbuddy2api",version:se,port:this.actualPort||this.preferredPort,total:t.total,healthy:t.healthy,cooling:t.cooling,disabled:t.disabled,manual_disabled:t.manualDisabled,in_flight_full:t.inFlightFull,remain:r,realm_totals:{cn:s,global:a},sticky_sessions:this.scheduler.stickyMap.size,discoveredModels:this.discoveredModels.length,waf_ip_blocked:this.scheduler.wafIPGate.active(),degrade_active:this.scheduler.degradeGate.active(),today:n.today,uptimeSec:Math.floor((Date.now()-this.startedAt)/1e3)}}getStatusPayload(){let e=this.getPublicStatusSnapshot(),t=this.scheduler.store.getAll().map(s=>{let a=this.scheduler.getAccountDiagnostics(s.account.uid);return{uid:s.account.uid,nickname:s.account.nickname,realm:s.auth?.realm||"cn",...a}});return{...e,accounts:t,active:this.scheduler.store.activeUid}}async start(){return this.server=$o.default.createServer(async(e,t)=>{if(t.setHeader("Access-Control-Allow-Origin","*"),t.setHeader("Access-Control-Allow-Methods","GET, POST, PUT, PATCH, DELETE, OPTIONS"),t.setHeader("Access-Control-Allow-Headers","*"),e.method==="OPTIONS"){t.writeHead(200),t.end();return}let s=new URL(e.url,`http://${e.headers.host||"127.0.0.1"}`),a=s.pathname;try{let n=this._getRuntimeConfig(),r=Bo(e,n.ipWhitelist);if(!r.allowed){G(t,403,{error:{message:`Access denied by IP whitelist (client: ${r.clientIP})`,type:"access_denied",code:"ip_not_allowed"}});return}if(e.method==="GET"&&(a==="/ui/public/status"||a==="/plugins/dsh-workbuddy2api/public/status")){G(t,200,{ok:!0,...this.getPublicStatusSnapshot(),models:this.getModelsList(!1,!1).slice(0,80)});return}if(e.method==="GET"&&(a==="/portal"||a==="/"&&n.portalAsHome)&&typeof this.portalHandler=="function"&&s.searchParams.get("format")!=="json"&&await this.portalHandler(e,t,a,s)||e.method==="GET"&&(a==="/"||a==="/console"||a==="/dashboard")&&typeof this.dashboardHandler=="function"&&s.searchParams.get("format")!=="json"&&await this.dashboardHandler(e,t,a,s)||a.startsWith("/plugins/dsh-workbuddy2api/")&&typeof this.pluginRouterHandler=="function"&&await this.pluginRouterHandler(e,t,a,s))return;if(e.method==="GET"&&(a==="/health"||a==="/")){let u=this.scheduler.store.getAll();G(t,200,{status:"ok",service:"dsh-workbuddy2api",version:se,port:this.actualPort||this.preferredPort,accounts:u.length,enabledAccounts:u.filter(p=>!this.scheduler.isAccountUnavailable(p)).length,active:this.scheduler.store.activeUid,discoveredModels:this.discoveredModels.length,uptimeSec:Math.floor((Date.now()-this.startedAt)/1e3)});return}if(e.method==="GET"&&a==="/healthz"){let u=this.getPublicStatusSnapshot();t.setHeader("X-Service","dsh-workbuddy2api"),G(t,u.healthy>0?200:503,{healthy:u.healthy,total:u.total,service:"dsh-workbuddy2api",realm_servable:{cn:u.realm_totals.cn.healthy>0,global:u.realm_totals.global.healthy>0}});return}if(!this.checkAuth(e,s)){let u=e._authError||{status:401,message:"Invalid or missing gateway API key"};G(t,u.status,{error:{message:u.message,type:u.status===429?"rate_limit_error":"authentication_error"}});return}let l=!e._wbUser||e._wbUser.role==="admin",c=()=>{G(t,403,{error:{message:"Admin privileges required for this endpoint",type:"admin_required",code:"admin_required"}})};if(e.method==="GET"&&a==="/status"){if(!l){c();return}G(t,200,this.getStatusPayload());return}let i=a.match(/^\/admin\/accounts\/([^/]+)\/(disable|enable|revive)$/);if(e.method==="POST"&&i){if(!l){c();return}let u=decodeURIComponent(i[1]),p=i[2],h=await Ge(e,t)||{},k=null;if(p==="disable"?k=this.scheduler.store.setManualDisabled(u,!0,h.reason||"manual"):p==="enable"?k=this.scheduler.store.setManualDisabled(u,!1,""):(k=this.scheduler.store.reviveAccount(u),this.scheduler.clearCooldown(u)),!k||!k.found){G(t,404,{error:{message:`account not found: ${u}`,type:"not_found"}});return}G(t,200,{uid:u,manual_disabled:!!k.acc.manualDisabled,manual_reason:k.acc.manualDisabledReason||"",disabled:!!k.acc.disabled,changed:!!k.changed});return}if(e.method==="GET"&&a==="/v1/stats"){if(!l){c();return}let u=this.scheduler.store.getAll(),p=s.searchParams.get("date")||"";G(t,200,{ok:!0,...this.ledger.getStats(this.getModelCatalogMap(),p),discoveredModels:this.discoveredModels.length,pool:{total:u.length,enabled:u.filter(h=>!this.scheduler.isAccountUnavailable(h)).length}});return}if(e.method==="POST"&&a==="/v1/stats/reset"){if(!l){c();return}this.ledger.reset(),G(t,200,{ok:!0,message:"\u7528\u91CF\u8D26\u672C\u5DF2\u6E05\u7A7A"});return}if(e.method==="GET"&&(a==="/v1/models"||a==="/models")){let u=s.searchParams.get("all")==="1",p=s.searchParams.get("free")==="1"||process.env.FREE_ONLY_MODELS==="1"||String(process.env.FREE_ONLY_MODELS||"").toLowerCase()==="true",h=String(e.headers["user-agent"]||"").toLowerCase(),k=s.searchParams.get("bare")==="true"||e.headers["x-include-bare-models"]==="true"||/new-api|one-api|openai|langchain/.test(h),b=this.getModelCatalogMap(),v=this.getModelsList(u,k),I=e._wbUser||null,A=u?v:v.filter(D=>!this.isModelUnusableForPool(D?.id));p&&(A=A.filter(D=>D?.is_free||rt(D?.id))),this._isUserRestricted(I)&&(A=A.filter(D=>this.isModelEntryAllowedForUser(I,D,b))),G(t,200,{object:"list",data:A});return}if(e.method==="POST"&&(a==="/v1/chat/completions"||a==="/chat/completions")){let u=await Ge(e,t);if(!u)return;await this.executeChatPipeline(e,t,u,"chat",u.model);return}if(e.method==="POST"&&(a==="/v1/messages"||a==="/messages")){let u=await Ge(e,t);if(!u)return;let p=ko(u);await this.executeChatPipeline(e,t,p,"anthropic",u.model);return}if(e.method==="POST"&&(a==="/v1/messages/count_tokens"||a==="/messages/count_tokens")){let u=await Ge(e,t);if(!u)return;G(t,200,{input_tokens:wo(u)});return}if(e.method==="POST"&&(a==="/v1/responses"||a==="/responses")){let u=await Ge(e,t);if(!u)return;let p=Eo(u);await this.executeChatPipeline(e,t,p,"responses",u.model);return}if(e.method==="POST"&&(a==="/v1/images/generations"||a==="/v2/images/generations")){await this.handleImageCreate(e,t,!1);return}if(e.method==="POST"&&(a==="/v1/images/edits"||a==="/v2/images/edits")){await this.handleImageCreate(e,t,!0);return}if(e.method==="POST"&&(a==="/v1/videos/generations"||a==="/v2/videos/generations")){await this.handleVideoCreate(e,t);return}if(e.method==="GET"&&(a==="/v1/videos/tasks"||a==="/v2/videos/tasks")){if(!l){c();return}G(t,200,{object:"list",data:[...this.videoTaskAccountMap.entries()].map(([u,p])=>({id:u,...p}))});return}let d=a.match(/^\/v[12]\/videos\/(?:tasks|generations)\/([^/]+)$/);if(e.method==="GET"&&d){let u=decodeURIComponent(d[1]),p=this.videoTaskAccountMap.get(u);if(!l&&!(ie(e._wbUser.allowedModels,p?.model||"kling-video-v3")||ie(e._wbUser.allowedModels,"cn:kling-video-v3"))){G(t,403,{error:{message:"Model access denied for video tasks",type:"model_not_allowed",code:"model_not_allowed"}});return}await this.handleVideoQuery(t,u);return}G(t,404,{error:{message:"Not Found",type:"invalid_request_error"}})}catch(n){t.headersSent||G(t,500,{error:{message:n.message,type:"api_error"}})}}),new Promise(e=>{let t=!1;this.server.once("listening",()=>{this.actualPort=this.server.address().port,console.log(`[loopback] \u{1F680} \u591A\u534F\u8BAE\u517C\u5BB9\u7F51\u5173\u4E0E\u63A7\u5236\u53F0\u5DF2\u5C31\u7EEA: http://127.0.0.1:${this.actualPort}/`),e(this.actualPort)}),this.server.on("error",s=>{if(s.code==="EADDRINUSE"){if(!t&&this.preferredPort!==0){t=!0,setTimeout(()=>{this.server?.listen(this.preferredPort,"0.0.0.0")},200);return}console.warn(`[loopback] \u7AEF\u53E3 ${this.preferredPort} \u88AB\u5360\u7528\uFF0C\u81EA\u52A8\u5206\u914D\u53EF\u7528\u7AEF\u53E3...`),this.server?.listen(0,"0.0.0.0")}}),this.server.listen(this.preferredPort,"0.0.0.0")})}_handleObservedUsageCost(e,t,s,a,n){if(!e||!a)return;a.hasCredit&&(typeof this.scheduler.noteModelCost=="function"&&this.scheduler.noteModelCost(e,t,a.credit,a.totalTokens||0),a.credit>0&&this.scheduler.deductAccountCredits(e,a.credit));let r=a.quota;if(a.hasCredit&&a.credit>0&&(!r||Number(r.percent||0)<100)&&this.markObservedPaidModel(t,a.credit),!!!s?.isFree)return;let c=!!(a.hasCredit&&a.credit>0),i=!!(r&&Number(r.percent||0)>=100);if(!c&&!i)return;let d=Xa(r),u=String(t||"").replace(/^(cn:|global:|solo:|trae:)/i,""),p=`free quota exhausted (credit=${Number(a.credit||0).toFixed(2)}, quota=${Number(r?.percent||0)}%)`,h=new Set([u]);if(Array.isArray(r?.shared_models))for(let k of r.shared_models){let b=String(k||"").trim();b&&h.add(b)}for(let k of h)this.scheduler.cooldownFreeQuotaModel(e,d,k,p);n&&this.scheduler.stickyMap.delete(`${n}::${u}`)}async executeChatPipeline(e,t,s,a="chat",n=""){let r=e._wbUser||null,l=this.getModelCatalogMap(),c=this._getRuntimeConfig(),i=String(n||s.model||"").trim(),d=i===""||i.toLowerCase()==="auto"||i.toLowerCase()==="default-model";if(d&&(this._isUserRestricted(r)||c.autoFreeEnabled!==!1)){if(this.isUserModelAllowed(r,"auto-free",l))i="auto-free";else if(Ie(r?.modelScope)==="custom"&&!i){let S=(r?.allowedModels||[]).find(E=>E&&!String(E).includes("*"));S&&(i=S)}}else d&&(i="cn:deepseek-v4.1-flash");if(!this.isUserModelAllowed(r,i,l)){let S=`Model "${n||s.model||i}" is not allowed for this API key (only free models and admin-approved models are permitted)`,E=a==="anthropic"?{type:"error",error:{type:"permission_error",message:S}}:{error:{message:S,type:"model_not_allowed",code:"model_not_allowed"}};t.writeHead(403,{"Content-Type":"application/json"}),t.end(JSON.stringify(E));return}let u=!this._isUserRestricted(r),p=this.filterAllowedCandidates(r,i,this.resolveModelCandidates(i,{allowPaidFallback:u}),l);if(p.length===0){let S=`Model "${n||s.model||i}" has no permitted candidate models for this API key`,E=a==="anthropic"?{type:"error",error:{type:"permission_error",message:S}}:{error:{message:S,type:"model_not_allowed",code:"model_not_allowed"}};t.writeHead(403,{"Content-Type":"application/json"}),t.end(JSON.stringify(E));return}let h={...s},k=Ja(h),b=!!h.stream,v=`chatcmpl-${Date.now()}`,A=vo(e.headers,h)||To(h)||"",D=Ao(h),C=e.headers["x-conversation-request-id"]||So(A,D),R={conversationId:_o(e.headers,h)||(A?Co(A):""),conversationRequestId:C,traceId:e.headers["x-trace-id"]},g=Date.now(),m=p[0]||"global:hy4free",f=l.get(m)||l.get(m.replace(/^(cn:|global:)/i,"")),y=f?.rate||"-",w=null,_={...h},x=0;try{let S=null;for(let z=0;z<p.length;z++){let q=p[z];if(z<p.length-1&&this.scheduler.isRouteModelCooling(q))continue;m=q,f=l.get(m)||l.get(m.replace(/^(cn:|global:)/i,"")),y=f?.rate||"-",_={...h,model:m},this.applyPromptMode(_);let j=this.getFreeRealmsForModel(m,l),J=!1;for(;!J;)try{w=await this.scheduler.executeWithFailover(m,async ee=>{let de=new AbortController,ts=Number(c.headerTimeoutMs||45e3),wt=ts>0?setTimeout(()=>de.abort(new Error(`Upstream header timed out after ${ts}ms`)),ts):null;wt?.unref&&wt.unref();try{return{...await this.client.chatStream(ee,_,de.signal,R),abortController:de}}finally{wt&&clearTimeout(wt)}},{sessionKey:A,isFree:!!f?.isFree,freeRealms:j,hasBackupCandidate:z<p.length-1}),J=!0}catch(ee){if(ee.kind===P.PROMPT_TOO_LONG&&x<2){let de=so(_);if(de.pruned){x+=1,_=de.payload,console.warn(`[loopback] 11115 \u4E0A\u4E0B\u6587\u8D85\u9650\uFF0C\u81EA\u52A8\u88C1\u526A\u6700\u65E9\u5BF9\u8BDD\u8F6E\u6B21\u62A2\u6551\u91CD\u8BD5 (${x}/2)...`);continue}}if(S=ee,ee.kind===P.CONTENT_BLOCKED||ee.kind===P.IMAGE_INVALID||ee.kind===P.PROMPT_TOO_LONG||ee.kind===P.BAD_PARAMS||ee.code==="waf_ip_blocked")throw ee;z<p.length-1&&(this.scheduler.tripRouteModel(q,6e4),console.warn(`[failover] \u5019\u9009\u6A21\u578B ${q} \u4E0D\u53EF\u7528 (${ee.message})\uFF0C\u81EA\u52A8\u5207\u6362\u81F3 ${p[z+1]}`));break}if(w)break}if(!w)throw S||new Error("all accounts and candidate models are unavailable, please retry later");let E=w.account?.account?.uid||"",B=w.account?.account?.nickname||E.slice(0,8)||"-",L=w.account?.auth?.realm||"-";if(this.scheduler.beginInFlight(v,{uid:E,nickname:B,realm:L,model:m,rate:y,mode:b?"stream":"sync",protocol:a}),w.isVideo){try{if(b)if(a==="anthropic"){let q=Us(t,i);await w.executeVideo(j=>{q.pushOpenAIEvent({choices:[{delta:{content:j}}]})}),q.finish({promptTokens:20,completionTokens:60})}else Fe(t),await w.executeVideo(q=>{t.write($s(v,i,q))}),t.write($s(v,i,"","stop")),t.write(`data: [DONE]

`),t.end();else{let q="";await w.executeVideo(J=>{q+=J});let j={id:v,object:"chat.completion",created:Math.floor(Date.now()/1e3),model:i,choices:[{index:0,message:{role:"assistant",content:q},finish_reason:"stop"}],usage:{prompt_tokens:20,completion_tokens:Math.max(1,Math.ceil(q.length/4))}};a==="anthropic"?G(t,200,Hs(j,i)):a==="responses"?G(t,200,Fs(j,i)):G(t,200,j)}let z=Date.now()-g;this.ledger.record(m,20,60,!1,{durationMs:z,success:!0}),this.ledger.addRequestLog({model:m,rate:y,mode:b?"stream":"sync",protocol:a,status:200,uid:E,account:B,realm:L,ttfbMs:0,durationMs:z,promptTokens:20,completionTokens:60,hasCredit:!1})}finally{this.scheduler.endInFlight(v),w.release()}return}let N=w.bodyStream.getReader(),Z=new TextDecoder,U=!1,K=null,F=c.streamIdleTimeoutMs,oe=()=>{K&&clearTimeout(K),F>0&&(K=setTimeout(()=>{U=!0,w.abortController?.abort?.(),N.cancel().catch(()=>{})},F),K.unref&&K.unref())},Y=()=>{t.writableEnded||(U=!0,w.abortController?.abort?.(),N.cancel().catch(()=>{}))};t.on("close",Y);let Te={model:m.replace(/^(cn:|global:)/i,""),hasImage:k,modelInCatalog:!!f,modelSupportsImages:!!(f?.supportsImages??!0)};if(b){let z=null;a==="anthropic"?z=Us(t,i):a==="responses"?z=Mo(t,i):Fe(t);let q=Ns(t,{forwardRaw:a==="chat",startTime:g,transformErrorFrame:j=>Va(j,Te,(J,ee)=>this.client.classifyError(J,ee)),onEvent:j=>{z&&j&&z.pushOpenAIEvent(j)}});try{for(oe();!U;){let{done:J,value:ee}=await N.read();if(J)break;oe(),q.push(Z.decode(ee,{stream:!0}))}let j=Z.decode();j&&q.push(j),q.finish(),z?z.finish(q.getUsage()):t.writableEnded||t.end()}finally{K&&clearTimeout(K),q.stop(),t.off("close",Y),this.scheduler.endInFlight(v),w.release();let j=q.getUsage();this.userManager&&r&&j.hasCredit&&j.credit>0&&this.userManager.deductUserCredit(r,j.credit),this._handleObservedUsageCost(E,m,f,j,A);let J=Date.now()-g;this.ledger.record(m,j.promptTokens,j.completionTokens,j.cacheHit,{...j,durationMs:J,success:!U}),this.ledger.addRequestLog({model:m,rate:y,mode:"stream",protocol:a,status:200,uid:E,account:B,realm:L,...j,durationMs:J})}return}let he="",we="",Q="stop",fe=new Map,it=Ns(null,{forwardRaw:!1,heartbeatMs:0,startTime:g,onEvent:z=>{let q=z?.choices?.[0];if(!q)return;let j=q.delta||{};if(typeof j.content=="string"&&(he+=j.content),typeof j.reasoning_content=="string"&&(we+=j.reasoning_content),Array.isArray(j.tool_calls))for(let J of j.tool_calls){if(!J)continue;let ee=typeof J.index=="number"?J.index:fe.size,de=fe.get(ee)||{id:"",type:"function",function:{name:"",arguments:""}};J.id&&(de.id=J.id),J.type&&(de.type=J.type),J.function?.name&&(de.function.name+=J.function.name),typeof J.function?.arguments=="string"&&(de.function.arguments+=J.function.arguments),fe.set(ee,de)}q.finish_reason&&(Q=q.finish_reason)}});try{for(oe();!U;){let{done:q,value:j}=await N.read();if(q)break;oe(),it.push(Z.decode(j,{stream:!0}))}let z=Z.decode();z&&it.push(z),it.finish()}finally{K&&clearTimeout(K),it.stop(),t.off("close",Y),this.scheduler.endInFlight(v),w.release()}let lt=[...fe.entries()].sort((z,q)=>z[0]-q[0]).map(([,z])=>({id:z.id||`call_${Date.now()}`,type:z.type||"function",function:{name:z.function.name,arguments:z.function.arguments||""}}));lt=to(lt).map(z=>({...z,function:{...z.function,arguments:z.function.arguments||"{}"}}));let Qt={role:"assistant",content:lt.length>0&&!he?null:he};we&&(Qt.reasoning_content=we),lt.length>0&&(Qt.tool_calls=lt,Q==="stop"&&(Q="tool_calls"));let ne=it.getUsage();this.userManager&&r&&ne.hasCredit&&ne.credit>0&&this.userManager.deductUserCredit(r,ne.credit),this._handleObservedUsageCost(E,m,f,ne,A);let na=Date.now()-g,es={id:v,object:"chat.completion",created:Math.floor(Date.now()/1e3),model:i,choices:[{index:0,message:Qt,finish_reason:Q}],usage:{prompt_tokens:ne.promptTokens,completion_tokens:ne.completionTokens,total_tokens:ne.promptTokens+ne.completionTokens,...ne.hasCredit?{credit:ne.credit,cost_credits:ne.credit}:{}}};a==="anthropic"?G(t,200,Hs(es,i)):a==="responses"?G(t,200,Fs(es,i)):G(t,200,es),this.ledger.record(m,ne.promptTokens,ne.completionTokens,ne.cacheHit,{...ne,durationMs:na,success:!0}),this.ledger.addRequestLog({model:m,rate:y,mode:"sync",protocol:a,status:200,uid:E,account:B,realm:L,...ne,durationMs:na})}catch(S){this.scheduler.endInFlight(v);let E=S.status&&S.status>=400&&S.status<600?S.status:S.kind===P.SOFT_RATE?429:503;S.retryAfterSec>0&&!t.headersSent&&t.setHeader("Retry-After",String(S.retryAfterSec));let B=S.kind||P.NONE,L=Ss(B,S.message,{model:m.replace(/^(cn:|global:)/i,""),hasImage:k,modelInCatalog:!!f,modelSupportsImages:!!(f?.supportsImages??!0)})||qa,N=Date.now()-g;this.ledger.record(m,0,0,!1,{durationMs:N,success:!1}),this.ledger.addRequestLog({model:m,rate:y,mode:b?"stream":"sync",protocol:a,status:E,uid:"-",account:"-",realm:"-",durationMs:N,error:S.message}),t.headersSent||(a==="anthropic"?G(t,E,{type:"error",error:{type:S.code||"api_error",message:S.message,gateway_hint:L}}):G(t,E,{error:{message:S.message,type:S.code||"api_error",code:S.code||(E===429?"rate_limit_exceeded":"no_healthy_account"),gateway_hint:L}}))}}async handleVideoCreate(e,t){let s=await Ge(e,t);if(!s)return;let a=String(s.model||"kling-video-v3"),n=this.resolveModel(a),r=n.includes("minimax")||n.includes("hailuo")||n.includes("\u6D77\u87BA")?"minimax-video-h3":"kling-video-v3",l=e._wbUser||null;if(this._isUserRestricted(l)&&!(ie(l.allowedModels,a)||ie(l.allowedModels,r)||ie(l.allowedModels,`cn:${r}`))){G(t,403,{error:{message:`Model "${a}" is not allowed for this API key (only free models and admin-approved models are permitted)`,type:"model_not_allowed",code:"model_not_allowed"}});return}let c=await this.scheduler.executeWithFailover(n,async i=>{let d=this.client.getChatBase(i),u=await fetch(`${d}${qe}`,{method:"POST",headers:this.client.buildHeaders(i,!1),body:JSON.stringify({...s,model:r}),signal:AbortSignal.timeout(3e4)}),p=await u.json().catch(()=>({}));return!u.ok||p.code!==0&&p.code!==200?{ok:!1,status:u.status,kind:this.client.classifyError(u.status,p),message:p.msg||p.message||`\u89C6\u9891\u4EFB\u52A1\u521B\u5EFA\u5931\u8D25 (${u.status})`}:{ok:!0,data:p}});try{let i=c.data?.data?.id||c.data?.id;if(i){if(this.videoTaskAccountMap.size>200){let d=this.videoTaskAccountMap.keys().next().value;this.videoTaskAccountMap.delete(d)}this.videoTaskAccountMap.set(i,{uid:c.account.account.uid,model:r,createdAt:Date.now(),status:c.data?.data?.status||c.data?.status||"queued"})}G(t,200,{id:i,object:"video.generation",model:r,...c.data?.data||c.data||{}})}finally{c.release()}}async handleVideoQuery(e,t){let s=this.videoTaskAccountMap.get(t),a=s?this.scheduler.store.get(s.uid):null,n=async l=>{let c=this.client.getChatBase(l),i=await fetch(`${c}${qe}/${encodeURIComponent(t)}`,{headers:this.client.buildHeaders(l,!1),signal:AbortSignal.timeout(15e3)}),d=await i.json().catch(()=>({}));return i.ok?{ok:!0,data:d}:{ok:!1,status:i.status,kind:this.client.classifyError(i.status,d),message:d.msg||`\u67E5\u8BE2\u89C6\u9891\u4EFB\u52A1\u5931\u8D25 (${i.status})`}};if(a){let l=await n(a);if(l.ok){s&&(s.status=l.data?.data?.status||l.data?.status||s.status),G(e,200,l.data?.data||l.data);return}}let r=await this.scheduler.executeWithFailover("kling-video-v3",n);try{G(e,200,r.data?.data||r.data)}finally{r.release()}}async handleImageCreate(e,t,s=!1){let a={};if(String(e.headers["content-type"]||"").toLowerCase().includes("multipart/form-data"))try{let u=await new Request("http://localhost/upload",{method:"POST",headers:e.headers,body:e,duplex:"half"}).formData();a.model=String(u.get("model")||"").trim(),a.prompt=String(u.get("prompt")||""),a.size=String(u.get("size")||"").trim(),u.get("n")&&(a.n=Number(u.get("n"))||1),u.get("response_format")&&(a.response_format=String(u.get("response_format"))),u.get("quality")&&(a.quality=String(u.get("quality"))),u.get("style")&&(a.style=String(u.get("style"))),u.get("background")&&(a.background=String(u.get("background"))),u.get("input_fidelity")&&(a.input_fidelity=String(u.get("input_fidelity")));let p=[];for(let h of["image","image[]"])for(let k of u.getAll(h))if(typeof k=="string"&&k.trim())p.push(k.trim());else if(k&&typeof k.arrayBuffer=="function"){let b=Buffer.from(await k.arrayBuffer());if(b.length>0){let v=k.type&&k.type.startsWith("image/")?k.type:"image/png";p.push(`data:${v};base64,${b.toString("base64")}`)}}p.length>0&&(a.image=p)}catch(u){G(t,400,{error:{message:`Invalid multipart form data: ${u.message}`,type:"invalid_request_error"}});return}else if(a=await Ge(e,t),!a)return;if(!String(a.prompt||"").trim()){G(t,400,{error:{message:"prompt is required",type:"invalid_request_error"}});return}let r=s?"hunyuan-image-v2.0-general-edit":"hunyuan-image-v3.0",l=String(a.model||r).trim()||r,c=le(l),i=e._wbUser||null;if(this._isUserRestricted(i)&&!(ie(i.allowedModels,l)||ie(i.allowedModels,c)||ie(i.allowedModels,`cn:${c}`))){G(t,403,{error:{message:`Model "${l}" is not allowed for this API key (only permitted models are allowed)`,type:"model_not_allowed",code:"model_not_allowed"}});return}let d=this.resolveModel(l);try{let u=await this.scheduler.executeWithFailover(d,async p=>{let h=await Do(this.client,p,{...a,model:c},s);return h.ok?{ok:!0,data:h}:h});try{let p=u.data,h=Number(p?.usage?.credit||0);p?.usage&&p.usage.credit!==void 0&&typeof this.scheduler.noteModelCost=="function"&&this.scheduler.noteModelCost(u.account.account.uid,c,h,p.usage.total_tokens||0),h>0&&(this.scheduler.deductAccountCredits(u.account.account.uid,h),this.userManager&&i&&this.userManager.deductUserCredit(i,h)),G(t,200,{created:p.created||Math.floor(Date.now()/1e3),data:p.data||[],...p.usage?{usage:p.usage}:{}})}finally{u.release()}}catch(u){let p=u.statusCode||502;G(t,p,{error:{message:u.message,type:u.code||"api_error"}})}}stop(){if(this.server){try{this.server.closeAllConnections?.()}catch{}try{this.server.closeIdleConnections?.()}catch{}try{this.server.close()}catch{}this.server=null}}};function Xs(o=""){return o.length<=20?o:`${o.slice(0,15)}...${o.slice(-5)}`}function Br(o,e,t="alert"){let s=String(o||"").toLowerCase();return s.includes("feishu.cn")||s.includes("larksuite.com")?{msg_type:"text",content:{text:e}}:s.includes("qyapi.weixin.qq.com")||s.includes("dingtalk.com")?{msgtype:"text",text:{content:e}}:s.includes("api.telegram.org")?{text:e}:s.includes("discord.com/api/webhooks")||s.includes("discordapp.com/api/webhooks")?{content:e}:{event:t,text:e,timestamp:Math.floor(Date.now()/1e3)}}var Jt=class{constructor(e={}){this.configStore=e.configStore||null,this.fetchFn=e.fetchFn||fetch,this.lastAlertAt=new Map,this.history=[]}getConfig(){let t=(this.configStore?this.configStore.getAll():{}).alerts||{};return{enabled:!!t.enabled,webhooks:Array.isArray(t.webhooks)?t.webhooks.filter(Boolean):[],events:Array.isArray(t.events)&&t.events.length>0?t.events:["ban","401","cooling","low_credit"],minCredit:Math.max(0,Number(t.minCredit??50)||0)}}isEventAllowed(e){let t=this.getConfig();return!t.enabled||t.webhooks.length===0?!1:t.events.length===0?!0:t.events.some(s=>String(s).toLowerCase()===String(e).toLowerCase())}_shouldThrottle(e,t){let s=Date.now(),a=this.lastAlertAt.get(e)||0;if(s-a<t)return!0;if(this.lastAlertAt.set(e,s),this.lastAlertAt.size>500){let n=this.lastAlertAt.keys().next().value;this.lastAlertAt.delete(n)}return!1}_recordHistory(e,t,s){this.history.unshift({id:`alt-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,event:e,summary:t.slice(0,200),time:new Date().toISOString(),results:s}),this.history.length>30&&(this.history.length=30)}async _sendSingleWebhook(e,t,s){let a=Br(e,t,s),n=await this.fetchFn(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a),signal:AbortSignal.timeout(8e3)});if(!n.ok)throw new Error(`HTTP ${n.status}`);return!0}async dispatch(e,t="alert"){let{webhooks:s}=this.getConfig();if(s.length===0)return{ok:!1,results:[{target:"-",ok:!1,error:"\u672A\u914D\u7F6E\u4EFB\u4F55 Webhook \u5730\u5740"}]};let a=[];for(let n of s)try{await this._sendSingleWebhook(n,e,t),a.push({target:Xs(n),ok:!0})}catch(r){console.warn(`[alert] webhook \u53D1\u9001\u5931\u8D25 (${Xs(n)}): ${r.message}`),a.push({target:Xs(n),ok:!1,error:r.message})}return this._recordHistory(t,e,a),{ok:a.some(n=>n.ok),results:a}}notifyBan(e,t,s){if(!this.isEventAllowed("ban")||this._shouldThrottle(`ban:${e}`,900*1e3))return;let a=`\u{1F6A8}\u3010DSH-WorkBuddy2API \u544A\u8B66\u3011\u8D26\u53F7\u5F02\u5E38\u5C01\u7981/\u505C\u7528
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
\u2022 \u5EFA\u8BAE: \u8BF7\u8865\u5145\u540C\u57DF\u8D26\u53F7\u6216\u5F00\u542F auto-free \u591A\u6A21\u578B\u515C\u5E95\u3002`;this.dispatch(s,"cooling").catch(()=>{})}notifyLowCredit(e,t,s){if(!this.isEventAllowed("low_credit"))return;let{minCredit:a}=this.getConfig();if(s>=a||this._shouldThrottle(`low_credit:${e}`,3600*1e3))return;let n=`\u{1F4B0}\u3010DSH-WorkBuddy2API \u544A\u8B66\u3011\u8D26\u53F7\u79EF\u5206\u4F4E\u4E8E\u9884\u8B66\u9608\u503C
\u2022 \u8D26\u53F7: ${t||"-"} (${e})
\u2022 \u5269\u4F59\u79EF\u5206: ${s} (< \u9608\u503C ${a})
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}`;this.dispatch(n,"low_credit").catch(()=>{})}async sendTestAlert(){let e=`\u{1F514}\u3010DSH-WorkBuddy2API \u6D4B\u8BD5\u901A\u77E5\u3011
\u2022 \u72B6\u6001: Webhook \u544A\u8B66\u901A\u9053\u8FDE\u901A\u6B63\u5E38
\u2022 \u65F6\u95F4: ${new Date().toLocaleString("zh-CN",{hour12:!1})}`;return this.dispatch(e,"test")}};var Ee=$(require("node:fs"),1),ea=$(require("node:os"),1),ze=$(require("node:path"),1);var bt=new Map;function Ho(o){return o==="global"?{base:V,origin:V}:{base:te,origin:X}}function Ys(o,e=""){let t={"Content-Type":"application/json",Accept:"application/json, text/plain, */*","X-Requested-With":"XMLHttpRequest",Origin:o,Referer:`${o}/`,"User-Agent":"CLI/2.63.2 CodeBuddy/2.63.2"};return e&&(t.Authorization=`Bearer ${e}`),t}async function Uo(o="cn",e=null){let t=o==="global"?"global":"cn",{base:s,origin:a}=Ho(t),n={auth:{realm:t}},r=await ae(`${s}/v2/plugin/auth/state?platform=CLI`,{method:"POST",headers:Ys(a),body:JSON.stringify({}),signal:AbortSignal.timeout(15e3)},n,e),l=await r.json().catch(()=>({}));if(!r.ok||l.code!==0)throw new Error(l.msg||`\u83B7\u53D6\u6388\u6743\u94FE\u63A5\u5931\u8D25 (HTTP ${r.status})`);let c=l.data?.state,i=(l.data?.authUrl||"").trim();if(!c||!i)throw new Error("\u4E0A\u6E38\u672A\u8FD4\u56DE\u5B8C\u6574\u7684 OAuth \u6388\u6743\u5730\u5740\u6216 state");let d=Date.now();for(let[u,p]of bt.entries())d-p.createdAt>900*1e3&&bt.delete(u);return bt.set(c,{realm:t,createdAt:d}),{state:c,url:i,realm:t}}async function Fo(o,e,t,s=null){let n=bt.get(e)?.realm||(o==="global"?"global":"cn"),{base:r,origin:l}=Ho(n),c={auth:{realm:n}},i;try{i=await ae(`${r}/v2/plugin/auth/token?state=${encodeURIComponent(e)}`,{method:"GET",headers:Ys(l),signal:AbortSignal.timeout(12e3)},c,s)}catch(g){return{success:!1,waiting:!0,notice:`\u7B49\u5F85\u6388\u6743\u54CD\u5E94 (${g.message})`}}let d=await i.json().catch(()=>({}));if(!i.ok||d.code!==0||!d.data?.accessToken)return{success:!1,waiting:!0};let u=d.data,p=u.domain||(n==="global"?"www.workbuddy.ai":"copilot.tencent.com"),h={};try{let m=await(await ae(`${r}/v2/plugin/login/account?state=${encodeURIComponent(e)}`,{method:"GET",headers:Ys(l,u.accessToken),signal:AbortSignal.timeout(12e3)},c,s)).json().catch(()=>({}));m.code===0&&m.data&&(h=m.data)}catch{}let k=Me(u.accessToken)||{},b=String(h.uid||h.userId||k.sub||k.uid||`wb-${Date.now().toString(36)}`).trim(),v=String(h.nickname||h.userName||k.email||k.name||k.nickname||`Account-${b.slice(0,8)}`).trim(),I=String(h.enterpriseId||"").trim(),A=String(h.provider||h.idp||h.loginType||h.type||k.provider||"").trim(),D=0;Number(k.exp)>0?D=Number(k.exp)*1e3:Number(u.expiresIn)>0&&Number(u.expiresIn)<86400*3650?D=Date.now()+Number(u.expiresIn)*1e3:D=Date.now()+7200*1e3;let C={account:{uid:b,nickname:v,enterpriseId:I,provider:A},auth:{realm:n,accessToken:u.accessToken,refreshToken:u.refreshToken||"",expiresAt:D,domain:p},disabled:!1,disabledReason:"",source:"oauth-browser"},M=null;if(n==="global")try{M=await _e(C,s),C._trialAutoChecked=!0}catch{}else{try{await ce(C)}catch{}try{await Be(C,(g,m)=>ae(g,m,C,s))}catch{}try{await Pe(C,(g,m)=>ae(g,m,C,s))}catch{}}let R=null;if(s&&typeof s.fetchBalance=="function")try{R=await s.fetchBalance(C),C.balance=R}catch{}return t.upsert(C),t.setActive(b),bt.delete(e),{success:!0,waiting:!1,account:{uid:b,nickname:v,realm:n,provider:A},balance:R,trialClaimed:!!M?.claimed}}var yt="/activity/workbuddy/invitation/v2",Pr={12301:"\u9080\u8BF7\u7801\u65E0\u6548\u6216\u4E0D\u5B58\u5728\uFF08\u6CE8\u610F\u56FD\u9645\u7248\u4E0E\u56FD\u5185\u7248\u4E0D\u4E92\u901A\uFF09",12302:"\u4E0D\u80FD\u7ED1\u5B9A\u81EA\u5DF1\u7684\u9080\u8BF7\u7801",12303:"\u5F53\u524D\u8D26\u53F7\u5DF2\u7ECF\u7ED1\u5B9A\u8FC7\u9080\u8BF7\u4EBA\uFF0C\u4E0D\u53EF\u91CD\u590D\u7ED1\u5B9A",12304:"\u4EC5\u9650\u65B0\u6CE8\u518C\u8D26\u53F7\u53EF\u7ED1\u5B9A\u9080\u8BF7\u7801",12305:"\u5F53\u524D\u9080\u8BF7\u6D3B\u52A8\u5DF2\u7ED3\u675F",12306:"\u6D3B\u52A8\u6216\u533A\u670D\u4E0D\u5339\u914D\uFF08\u8BF7\u6838\u5BF9\u56FD\u5185\u7248/\u56FD\u9645\u7248\uFF09",12310:"\u5F53\u524D\u8D26\u53F7\u5DF2\u7ECF\u7ED1\u5B9A\u8FC7\u9080\u8BF7\u4EBA\uFF0C\u4E0D\u53EF\u91CD\u590D\u7ED1\u5B9A",12311:"\u4EC5\u9650\u65B0\u6CE8\u518C\u8D26\u53F7\u53EF\u7ED1\u5B9A\u9080\u8BF7\u7801",12312:"\u5F53\u524D\u9080\u8BF7\u6D3B\u52A8\u5DF2\u7ED3\u675F",12313:"\u4E0D\u80FD\u7ED1\u5B9A\u81EA\u5DF1\u7684\u9080\u8BF7\u7801",12314:"\u6D3B\u52A8\u6216\u533A\u670D\u4E0D\u5339\u914D",12317:"\u5DF2\u8D85\u8FC7\u65B0\u7528\u6237\u7ED1\u5B9A\u65F6\u95F4\u7A97\u53E3",12319:"\u9080\u8BF7\u7801\u65E0\u6548\u6216\u5DF2\u5931\u6548"};function Lr(o){let e=String(o||"").trim();if(!e)return"";if(e.includes("://")||e.includes("inviteCode=")||e.includes("invite_code=")||e.includes("code="))try{let t=e.startsWith("http")?e:`https://www.workbuddy.ai/?${e.replace(/^[/?]+/,"")}`,s=new URL(t),a=s.searchParams.get("inviteCode")||s.searchParams.get("invite_code")||s.searchParams.get("code");if(a)return a.trim()}catch{}return e}function Dr(o,e){let t=String(e||"").trim();return t?o?.auth?.realm==="global"?`https://www.workbuddy.ai/?inviteCode=${encodeURIComponent(t)}`:`https://www.workbuddy.cn/events/invite?inviteCode=${encodeURIComponent(t)}`:""}async function kt(o,e,t,s){let a=async()=>{let c=await ae(o,{...e,headers:{...e.headers||{},Authorization:`Bearer ${t.auth.accessToken}`},signal:AbortSignal.timeout(1e4)},t,s),i=await c.json().catch(()=>({}));return{res:c,json:i}},{res:n,json:r}=await a();if((n.status===401||r.code===401||r.code===12153||r.code===10002)&&s&&t.auth?.refreshToken)try{await s.refreshToken(t),{res:n,json:r}=await a()}catch{}return{res:n,json:r}}async function Wo(o,e=null){if(!o?.account?.uid)throw new Error("\u8D26\u53F7\u4FE1\u606F\u65E0\u6548");let s=o.auth?.realm==="global"?V:X,a={Accept:"application/json","Content-Type":"application/json","X-CodeBuddy-Request":"1",Origin:s,Referer:`${s}/`},[n,r,l,c]=await Promise.all([kt(`${s}${yt}/my-code`,{method:"GET",headers:a},o,e).catch(A=>({res:{ok:!1},json:{msg:A.message}})),kt(`${s}${yt}/my-rewards`,{method:"GET",headers:a},o,e).catch(()=>({res:{ok:!1},json:{}})),kt(`${s}${yt}/invite-records`,{method:"GET",headers:a},o,e).catch(()=>({res:{ok:!1},json:{}})),kt(`${s}${yt}/my-progress`,{method:"GET",headers:a},o,e).catch(()=>({res:{ok:!1},json:{}}))]),i=n.res.ok&&n.json.code===0?n.json.data||{}:null,d=c.res.ok&&c.json.code===0?c.json.data||{}:null,u=r.res.ok&&r.json.code===0?r.json.data||{}:null,p=l.res.ok&&l.json.code===0?l.json.data||{}:null,h=String(i?.invite_code||d?.invite_code||"").trim(),k=Dr(o,h),b=Number(p?.total_invited??d?.invite_count??0),v=Number(p?.total_used??u?.valid_invite_count??d?.valid_invite_count??0),I=Number(u?.total_credits??p?.total_credits??d?.total_credits??0);return{inviteCode:h,inviteUrl:k,expiresAt:i?.expires_at||"never",invitedCount:b,validInviteCount:v,rewardCredit:I,baseCredits:Number(u?.base_credits??d?.base_credits??0),promotionCredits:Number(u?.promotion_credits??d?.promotion_credits??0),paymentCredits:Number(u?.payment_credits??d?.payment_credits??0),capValue:Number(u?.cap_value??3e4),friends:p?.friends||d?.invited_users||[],error:!h&&n.json?.msg?n.json.msg:""}}async function jo(o,e,t=null){let s=Lr(e);if(!s)return{ok:!1,message:"\u9080\u8BF7\u7801\u4E0D\u80FD\u4E3A\u7A7A"};let n=o.auth?.realm==="global"?V:X,r={Accept:"application/json","Content-Type":"application/json","X-CodeBuddy-Request":"1",Origin:n,Referer:`${n}/`};try{let{res:l,json:c}=await kt(`${n}${yt}/bind`,{method:"POST",headers:r,body:JSON.stringify({inviteCode:s})},o,t);if(l.ok&&c.code===0){let d=Number(c.data?.credit||c.data?.reward_credit||c.data?.granted_credits||0);return{ok:!0,inviteCode:s,reward:d,message:d>0?`\u7ED1\u5B9A\u6210\u529F\uFF0C\u83B7\u5F97 +${d} \u79EF\u5206\uFF01`:"\u9080\u8BF7\u7801\u7ED1\u5B9A\u6210\u529F\uFF01"}}let i=Pr[c.code];return{ok:!1,code:c.code,message:i||c.msg||`\u7ED1\u5B9A\u5931\u8D25 (HTTP ${l.status})`}}catch(l){return{ok:!1,message:`\u7ED1\u5B9A\u8BF7\u6C42\u5F02\u5E38: ${l.message}`}}}var Zs=$(require("node:zlib"),1);var Or=(()=>{let o=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let s=0;s<8;s++)t=t&1?3988292384^t>>>1:t>>>1;o[e]=t>>>0}return o})();function Nr(o){let e=4294967295;for(let t=0;t<o.length;t++)e=Or[(e^o[t])&255]^e>>>8;return(e^4294967295)>>>0}function $r(o){let e=[],t=[],s=0;for(let r of o){let l=Buffer.from(r.name,"utf8"),c=Buffer.isBuffer(r.content)?r.content:Buffer.from(r.content,"utf8"),i=Zs.default.deflateRawSync(c),d=Nr(c),u=Buffer.alloc(30);u.writeUInt32LE(67324752,0),u.writeUInt16LE(20,4),u.writeUInt16LE(2048,6),u.writeUInt16LE(8,8),u.writeUInt16LE(0,10),u.writeUInt16LE(0,12),u.writeUInt32LE(d,14),u.writeUInt32LE(i.length,18),u.writeUInt32LE(c.length,22),u.writeUInt16LE(l.length,26),u.writeUInt16LE(0,28),e.push(u,l,i);let p=Buffer.alloc(46);p.writeUInt32LE(33639248,0),p.writeUInt16LE(20,4),p.writeUInt16LE(20,6),p.writeUInt16LE(2048,8),p.writeUInt16LE(8,10),p.writeUInt16LE(0,12),p.writeUInt16LE(0,14),p.writeUInt32LE(d,16),p.writeUInt32LE(i.length,20),p.writeUInt32LE(c.length,24),p.writeUInt16LE(l.length,28),p.writeUInt16LE(0,30),p.writeUInt16LE(0,32),p.writeUInt16LE(0,34),p.writeUInt16LE(0,36),p.writeUInt32LE(0,38),p.writeUInt32LE(s,42),t.push(p,l),s+=30+l.length+i.length}let a=t.reduce((r,l)=>r+l.length,0),n=Buffer.alloc(22);return n.writeUInt32LE(101010256,0),n.writeUInt16LE(0,4),n.writeUInt16LE(0,6),n.writeUInt16LE(o.length,8),n.writeUInt16LE(o.length,10),n.writeUInt32LE(a,12),n.writeUInt32LE(s,16),n.writeUInt16LE(0,20),Buffer.concat([...e,...t,n])}function Hr(o){let e=[],t=-1;for(let r=o.length-22;r>=Math.max(0,o.length-65557);r--)if(o.readUInt32LE(r)===101010256){t=r;break}if(t===-1)return e;let s=o.readUInt32LE(t+16),a=o.readUInt16LE(t+10),n=s;for(let r=0;r<a&&n+46<=o.length&&o.readUInt32LE(n)===33639248;r++){let l=o.readUInt16LE(n+10),c=o.readUInt32LE(n+20),i=o.readUInt16LE(n+28),d=o.readUInt16LE(n+30),u=o.readUInt16LE(n+32),p=o.readUInt32LE(n+42),h=o.toString("utf8",n+46,n+46+i);if(n+=46+i+d+u,h.endsWith("/")||p+30>o.length||o.readUInt32LE(p)!==67324752)continue;let k=o.readUInt16LE(p+26),b=o.readUInt16LE(p+28),v=p+30+k+b,I=v+c;if(I>o.length)continue;let A=o.subarray(v,I);try{let D=null;l===0?D=Buffer.from(A):l===8&&(D=Zs.default.inflateRawSync(A)),D&&e.push({name:h,content:D})}catch{}}return e}function Ur(o){return o.replace(/\/\*[\s\S]*?\*\//g,"").split(/\r?\n/).filter(e=>{let t=e.trim();return t&&!t.startsWith("//")&&!t.startsWith("#")}).join(`
`).trim()}function Go(o,e="global"){if(!o||typeof o!="object")return null;let t=o.auth?.accessToken||o.auth?.access_token||o.accessToken||o.access_token||o.token||"",s=o.auth?.refreshToken||o.auth?.refresh_token||o.refreshToken||o.refresh_token||"";if(t&&(t.startsWith("http://")||t.startsWith("https://"))&&(t=""),s&&(s.startsWith("http://")||s.startsWith("https://"))&&(s=""),!t&&!s)return null;let a=Me(t)||Me(s)||{},n=o.account?.uid||o.uid||o.userId||a.sub||a.uid||`user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,r=(o.auth?.realm||o.realm||"").toLowerCase();if(!r){let c=String(o.auth?.domain||o.domain||a.iss||"").toLowerCase();c.includes("codebuddy")||c.includes("tencent")?r="cn":c.includes("workbuddy")?r="global":r=e}let l=o.account?.nickname||o.nickname||o.userName||o.email||a.email||a.name||a.nickname||`Account-${String(n).slice(0,8)}`;return{account:{uid:String(n),nickname:String(l),enterpriseId:o.account?.enterpriseId||o.enterpriseId||"",provider:o.account?.provider||o.provider||a.provider||""},auth:{realm:r==="cn"?"cn":"global",accessToken:t,refreshToken:s||t,expiresAt:o.auth?.expiresAt||o.expiresAt||(a.exp?a.exp*1e3:Date.now()+72e5),domain:o.auth?.domain||o.domain||(r==="cn"?"copilot.tencent.com":"www.workbuddy.ai")},disabled:!!o.disabled,disabledReason:o.disabledReason||"",source:o.source||"batch-import",updatedAt:Date.now()}}function Fr(o){let e=String(o||"").replace(/\\/g,"/").trim();if(!e||e.endsWith("/"))return!0;let t=e.toLowerCase(),s=t.split("/").pop()||"";return!!(!s||s.startsWith(".")||t.includes("__macosx/")||t.startsWith("data/")||s==="users.json"||s==="settings.json"||s==="state.json"||s==="usage.json"||s==="package.json"||s==="package-lock.json")}function zo(o,e="global"){let t=Buffer.isBuffer(o)?o:Buffer.from(String(o||""),"utf8"),s=[];if(t.length>=4&&t[0]===80&&t[1]===75){let r=Hr(t);for(let l of r){if(Fr(l.name))continue;let c=l.name.toLowerCase();if(c.endsWith(".json")||c.endsWith(".txt")||c.endsWith(".info")){let i=c.includes("cn")?"cn":c.includes("global")?"global":e;s.push(...zo(l.content,i))}}return s}let a=Ur(t.toString("utf8"));if(!a)return s;let n=r=>{if(Array.isArray(r)){let l=!1;for(let c of r)n(c)&&(l=!0);return l}if(r&&typeof r=="object"){for(let c of["accounts","auths","data","items","list","account_list","tokens","result"])if(c in r&&n(r[c]))return!0;let l=Go(r,e);if(l)return s.push(l),!0}return!1};if(a.startsWith("[")||a.startsWith("{"))try{let r=JSON.parse(a);return n(r),s}catch{}for(let r of a.split(/\r?\n/)){let l=r.trim();if(!l||l.startsWith("http://")||l.startsWith("https://"))continue;if(l.startsWith("{")||l.startsWith("[")){try{let d=JSON.parse(l);n(d)}catch{}continue}if(l==="}"||l==="},"||l==="]"||l==="],"||/^"[^"]+"\s*:/.test(l))continue;let c="",i="";if(l.includes("----")){let d=l.split("----").map(u=>u.trim()).filter(Boolean);d.length>=2&&(c=d[0],i=d[1])}else if(l.includes("|")){let d=l.split("|").map(u=>u.trim()).filter(Boolean);d.length>=2&&(c=d[0],i=d[1])}else if(l.includes(":")&&!l.startsWith("http")){let d=l.indexOf(":");c=l.slice(0,d).trim(),i=l.slice(d+1).trim()}else i=l,c=l;if(i||c){let d=Go({accessToken:c,refreshToken:i},e);d&&s.push(d)}}return s}async function Wr(o,e,t){try{let s=!!e.get(o.account.uid),a=!1;if(o.auth.refreshToken)try{await t.refreshToken(o),a=!0}catch{}let n=null;try{n=await t.fetchBalance(o),o.auth.realm==="cn"&&(!n||n.remain<=0)&&(await ce(o).catch(()=>{}),n=await t.fetchBalance(o).catch(()=>n))}catch(r){if(!a)throw r}return n&&(o.balance=n),e.upsert(o),{existed:s,ok:!0,entry:{uid:o.account.uid,nickname:o.account.nickname,realm:o.auth.realm,remain:n?n.remain:void 0,ok:!0}}}catch(s){return{existed:!1,ok:!1,entry:{uid:o.account.uid,nickname:o.account.nickname,realm:o.auth.realm,ok:!1,error:s.message}}}}async function qo(o,e,t,s="global"){let a=zo(o,s),n=new Array(a.length),r=0,l=0,c=0,i=Math.min(5,Math.max(1,a.length)),d=0,u=async()=>{for(;d<a.length;){let p=d++,h=await Wr(a[p],e,t);n[p]=h.entry,h.ok?h.existed?l++:r++:c++}};return await Promise.all(Array.from({length:i},()=>u())),{ok:!0,total:a.length,imported:r,updated:l,failed:c,results:n}}function Ko(o){let t=o.getAll().map(s=>({name:`${s.auth?.realm||"global"}-${s.account.uid}.json`,content:JSON.stringify(s,null,2)}));return $r(t)}var Jo=`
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
`;function Vo(o={}){let e=o.port||7863,t=o.version||se;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WorkBuddy 2API \u670D\u52A1\u95E8\u6237 \u2014 DSH Gateway</title>
  <style>${Jo}</style>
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
</html>`}function Vt(o={}){let e=o.port||7863;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WorkBuddy 2API Console \u2014 DSH \u9AD8\u53EF\u7528\u7F51\u5173</title>
  <style>${Jo}</style>
</head>
<body>
  <div class="topbar">
    <div class="brand">
      <span>\u26A1 WORKBUDDY 2API</span>
      <span class="brand-badge" id="gatewayBadge">ONLINE v${se} :${e}</span>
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
            <span id="updateInfoSpan" style="font-size:12px;color:#475569">\u5F53\u524D\u7248\u672C: v${se} (${ct})</span>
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
        document.getElementById('gatewayBadge').textContent = 'ONLINE v' + (data.serviceVersion || '${se}') + ' :' + (data.gatewayPort || ${e});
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
</html>`}function T(o,e,t){o.writableEnded||(o.headersSent||o.writeHead(e,{"Content-Type":"application/json; charset=utf-8"}),o.end(JSON.stringify(t)))}function Zo(o,e=25*1024*1024){return new Promise(t=>{let s=[],a=0;o.on("data",n=>{a+=n.length,a<=e&&s.push(n)}),o.on("end",()=>{t(Buffer.concat(s))}),o.on("error",()=>t(Buffer.alloc(0)))})}async function H(o){let e=await Zo(o);if(!e||e.length===0)return{};try{return JSON.parse(e.toString("utf8"))}catch{return{}}}function Qs(){return{count:0,enabledCount:0,healthyCount:0,remain:0,total:0,used:0,baseRemain:0,bonusRemain:0,purchasedRemain:0,expiringRemain:0}}function Xo(o,e,t,s){o.count+=1,!e.disabled&&!e.manualDisabled&&(o.enabledCount+=1,s||(o.healthyCount+=1)),t&&!t.error&&(o.remain+=Number(t.remain||0),o.total+=Number(t.total||0),o.used+=Number(t.used||0),o.baseRemain+=Number(t.baseRemain||0),o.bonusRemain+=Number(t.bonusRemain||0),o.purchasedRemain+=Number(t.purchasedRemain||0),o.expiringRemain+=Number(t.expiringRemain||0))}var Yo=["","https://gh-proxy.com/","https://ghfast.top/","https://ghproxy.net/","https://edgeone.gh-proxy.com/"];function jr(o=process.env){let e=String(o?.GH_PROXY||o?.UPDATE_MIRROR||"").trim();if(!e)return[...Yo];let t=e.endsWith("/")?e:`${e}/`;return[t,...Yo.filter(s=>s!==t)]}function ta(o){let e=String(o||"").trim().replace(/^v/i,"");if(!e)return null;let t=e.indexOf("+");t>=0&&(e=e.slice(0,t));let s="",a=e.indexOf("-");a>=0&&(s=e.slice(a+1),e=e.slice(0,a));let n=e.split(".").map(r=>Number(r.trim()));return n.length===0||n.length>4||n.some(r=>!Number.isInteger(r)||r<0)?null:{major:n[0]||0,minor:n[1]||0,patch:n[2]||0,pre:s}}function Xt(o,e){let t=ta(o),s=ta(e);if(!t||!s){let a=String(o||"").trim().replace(/^v/i,""),n=String(e||"").trim().replace(/^v/i,"");return a===n?0:a>n?1:-1}for(let a of["major","minor","patch"])if(t[a]!==s[a])return t[a]>s[a]?1:-1;return t.pre===s.pre?0:t.pre?s.pre&&t.pre>s.pre?1:-1:1}function Gr(o,e=ct){let t=String(o||""),s=/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi,a=null,n;for(;(n=s.exec(t))!==null;){let r=n[1],l=r.match(/href=["']([^"']*\/releases\/tag\/([^"'/#?]+))["']/i),c=r.match(/<title[^>]*>([\s\S]*?)<\/title>/i),i=r.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i),d=l?l[2].trim():"",u=c?c[1].trim():d;!d&&u&&ta(u)&&(d=/^v/i.test(u)?u:`v${u}`),d&&(!a||Xt(d,a.latestVersion)>0)&&(a={latestVersion:d,releaseTitle:u||d,releaseNotes:"\u5DF2\u901A\u8FC7 Release \u8BA2\u9605\u955C\u50CF\u6E90\u68C0\u6D4B\u5230\u6700\u65B0\u7248\u672C\u3002",releaseUrl:l?l[1].trim():`https://github.com/${e}/releases/tag/${d}`,publishedAt:i?i[1].trim():""})}if(!a)throw new Error("Atom feed \u4E2D\u672A\u5305\u542B\u6709\u6548 Release \u6807\u7B7E");return a}async function zr({githubRepo:o=ct,currentVersion:e=se,fetchImpl:t=fetch,mirrors:s=jr(),apiUrl:a=`https://api.github.com/repos/${o}/releases/latest`,tagsUrl:n=`https://api.github.com/repos/${o}/tags?per_page=1`,atomUrl:r=`https://github.com/${o}/releases.atom`,timeoutMs:l=5e3}={}){let c=[],i=!1,d={Accept:"application/vnd.github.v3+json","User-Agent":"dsh-workbuddy2api-updater"},u={Accept:"application/atom+xml, application/xml, text/xml","User-Agent":"dsh-workbuddy2api-updater"};for(let p of s){if(p.includes("ghfast.top")||p.includes("ghproxy.net")||p.includes("edgeone.gh-proxy.com"))continue;let h=p?`${p}${a}`:a,k=p?`API \u955C\u50CF (${p})`:"GitHub API \u76F4\u8FDE";try{let b=await t(h,{headers:d,signal:AbortSignal.timeout(l)});if(b.status===404){let A=p?`${p}${n}`:n,C=await(await t(A,{headers:d,signal:AbortSignal.timeout(l)})).json().catch(()=>[]),M=Array.isArray(C)&&C[0]?.name?C[0].name:`v${e}`;return{ok:!0,currentVersion:e,latestVersion:M,hasUpdate:Xt(M,e)>0,repoUrl:`https://github.com/${o}`,releaseNotes:"\u5F53\u524D\u4ED3\u5E93\u6682\u65E0\u6B63\u5F0F Release\uFF0C\u5DF2\u8BFB\u53D6\u6700\u65B0 Git Tag\u3002"}}if(!b.ok){c.push(`${k}: HTTP ${b.status}`);continue}let v=await b.json(),I=String(v?.tag_name||"").trim();if(!I){c.push(`${k}: \u7F3A\u5C11 tag_name`);continue}return{ok:!0,currentVersion:e,latestVersion:I,hasUpdate:Xt(I,e)>0,releaseTitle:v.name||I,releaseNotes:v.body||"",releaseUrl:v.html_url||`https://github.com/${o}/releases`,publishedAt:v.published_at||""}}catch(b){p||(i=!0),c.push(`${k}: ${b?.message||String(b)}`)}}for(let p of s){if(!p&&i)continue;let h=p?`${p}${r}`:r,k=p?`Atom \u955C\u50CF (${p})`:"Releases Atom \u76F4\u8FDE";try{let b=await t(h,{headers:u,signal:AbortSignal.timeout(l)});if(!b.ok){c.push(`${k}: HTTP ${b.status}`);continue}let v=await b.text(),I=Gr(v,o);return{ok:!0,currentVersion:e,...I,hasUpdate:Xt(I.latestVersion,e)>0}}catch(b){c.push(`${k}: ${b?.message||String(b)}`)}}return{ok:!1,currentVersion:e,repoUrl:`https://github.com/${o}`,error:`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25: ${c.join("; ")}`}}function Qo(o,e){let{scheduler:t,client:s,ledger:a,loopback:n,configStore:r,userManager:l,alertManager:c}=e,i=t.store,d=new Map,u=new Map,p=2e4;function h(g,m){if(!g||!m)return;let f=new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10);u.set(g,{date:f,ok:!!m.ok,status:m.status||(m.ok?"SUCCESS":"FAIL"),message:m.message||""}),t.recordCheckinResult?.(g,m)}async function k(g,m=!1){if(!g)return null;let f=g.account.uid,y=d.get(f);if(!m&&y&&Date.now()-y.fetchedAt<p)return y.data;try{let w=await s.fetchBalance(g);return g.balance=w,d.set(f,{data:w,fetchedAt:Date.now()}),t.updateAccountCredits(f,w.remain,w.expiringRemain,w.earliestExpireAt),t.reenableIfCredits(f,w.remain),c?.notifyLowCredit(f,g.account.nickname,w.remain),w}catch(w){return y?y.data:g.balance&&typeof g.balance.remain=="number"&&!g.balance.error?{...g.balance,stale:!0,error:w.message}:{remain:0,total:0,used:0,baseRemain:0,bonusRemain:0,purchasedRemain:0,expiringRemain:0,packCount:0,activePackCount:0,packages:[],error:w.message,fetchedAt:Date.now()}}}let b=g=>{g?d.delete(g):d.clear()},v=()=>r?r.getAll():{},I=(g,m)=>{if(!l)return!0;let f=l.checkWebAuth(g);return f.ok?f.user?.role!=="admin"?(T(m,403,{ok:!1,error:"\u9700\u8981\u7BA1\u7406\u5458\u6743\u9650"}),!1):!0:(T(m,401,{ok:!1,authRequired:!0,error:"\u8BF7\u5148\u767B\u5F55\u63A7\u5236\u53F0"}),!1)},A=[{path:"/plugins/dsh-workbuddy2api/status",handler:async(g,m)=>{let f=new URL(g.url,"http://localhost"),y=f.searchParams.get("refresh")==="1",w=f.searchParams.get("date")||"",_=l?l.checkWebAuth(g):{ok:!0,user:{username:"admin",role:"admin"}};if(l&&!_.ok){T(m,401,{ok:!1,authRequired:!0,error:"\u8BF7\u5148\u767B\u5F55\u63A7\u5236\u53F0"});return}let x=!!(l&&_.user?.role!=="admin"),S=i.getAll(),E=i.getActive(),B={all:Qs(),cn:Qs(),global:Qs()},L=new Date(Date.now()+8*3600*1e3).toISOString().slice(0,10),N=await Promise.all(S.map(async F=>{let oe=F.account.uid,Y=await k(F,y&&!t.isAccountUnavailable(F)),Te=t.getAccountDiagnostics(oe),he=F.auth?.realm==="global"?"global":"cn",we=u.get(oe);return Xo(B.all,F,Y,Te.coolingDown),Xo(B[he],F,Y,Te.coolingDown),{uid:oe,nickname:F.account.nickname,realm:F.auth.realm,enterpriseId:F.account.enterpriseId||"",provider:F.account.provider||"",disabled:!!F.disabled,disabledReason:F.disabledReason||"",manualDisabled:!!F.manualDisabled,manualDisabledReason:F.manualDisabledReason||"",source:F.source||"",inFlight:Te.inFlight,coolingDown:Te.coolingDown,diagnostics:Te,expiresAt:F.auth.expiresAt,updatedAt:F.updatedAt,balance:Y,hasProxy:!!String(F.proxy||F.auth?.proxy||"").trim(),proxy:(()=>{let Q=String(F.proxy||F.auth?.proxy||"").trim();if(!Q)return"";try{let fe=new URL(Q);return(fe.username||fe.password)&&(fe.username="***",fe.password=""),fe.toString()}catch{return"***"}})(),checkinState:we&&we.date===L?we:null}})),Z=!x&&E?await k(E,y):null,U=v(),K=x?[]:N;T(m,200,{ok:!0,serviceVersion:se,activeUid:x?"":i.activeUid,accounts:K,balance:Z,summary:x?null:B,gatewayPort:n.actualPort||n.preferredPort,aliases:x?{}:{...ve,...U.aliases||{}},modelRoutes:x?{}:U.modelRoutes||{},autoFreeEnabled:U.autoFreeEnabled!==!1,freeCandidates:x?[]:n.getFreeModelCandidates(),enabledModels:x?[]:U.enabledModels||Array.from(n.enabledModels),freeModels:x?[]:U.freeModels||[],discoveredModelsCount:n.discoveredModels?.length||0,inFlightRequests:x?[]:t.getInFlightRequests(),wafIpBlocked:x?!1:t.wafIPGate.active(),degradeActive:x?!1:t.degradeGate.active(),runtimeNetwork:x?{}:{detectedIPs:qs(),clientIP:ft(g)},auth:{hasPassword:l?l.hasWebPassword():!1,authenticated:_.ok,currentUser:_.user||null,allowRegister:!!U.allowRegister},alertHistory:x?[]:c?.history||[],config:x?{}:U,stats:x?{}:a.getStats(n.getModelCatalogMap(),w)})}},{path:"/plugins/dsh-workbuddy2api/accounts/switch",handler:async(g,m)=>{let f=await H(g),y=i.setActive(f.uid);T(m,200,{ok:y,activeUid:i.activeUid})}},{path:"/plugins/dsh-workbuddy2api/accounts/add",handler:async(g,m)=>{try{let f=await H(g),y=(f.accessToken||f.token||f.refreshToken||"").trim(),w=(f.refreshToken||f.token||"").trim();if(!y&&!w){T(m,400,{ok:!1,error:"Token \u6216 Refresh Token \u4E0D\u80FD\u4E3A\u7A7A"});return}let _=Me(y)||Me(w)||{},x=f.uid||_.sub||_.uid||`user-${Date.now().toString(36)}`,S=(f.realm||"").toLowerCase();if(!S){let Z=String(_.iss||"").toLowerCase();S=Z.includes("codebuddy")||Z.includes("tencent")?"cn":"global"}let E=f.nickname||_.nickname||_.name||_.email||`Account-${String(x).slice(0,6)}`,B={account:{uid:String(x),nickname:String(E),enterpriseId:f.enterpriseId||"",provider:_.provider||""},auth:{realm:S==="cn"?"cn":"global",accessToken:y||w,refreshToken:w||y,expiresAt:_.exp?_.exp*1e3:Date.now()+72e5,domain:S==="cn"?"copilot.tencent.com":"www.workbuddy.ai"}},L=!1;if(B.auth.refreshToken)try{await s.refreshToken(B),L=!0}catch{}let N=null;try{N=await s.fetchBalance(B),B.auth.realm==="cn"&&(!N||N.remain<=0)&&(await ce(B).catch(()=>{}),N=await s.fetchBalance(B).catch(()=>N))}catch(Z){if(!L)throw Z}N?(B.balance=N,d.set(B.account.uid,{data:N,fetchedAt:Date.now()}),t.updateAccountCredits(B.account.uid,N.remain,N.expiringRemain,N.earliestExpireAt),t.reenableIfCredits(B.account.uid,N.remain)):b(B.account.uid),i.upsert(B),T(m,200,{ok:!0,account:B,balance:N})}catch(f){T(m,400,{ok:!1,error:`\u8D26\u53F7\u51ED\u8BC1\u9A8C\u8BC1\u5931\u8D25: ${f.message}`})}}},{path:"/plugins/dsh-workbuddy2api/accounts/delete",handler:async(g,m)=>{let f=await H(g),y=i.delete(f.uid);b(f.uid),T(m,200,{ok:y})}},{path:"/plugins/dsh-workbuddy2api/accounts/import",handler:async(g,m)=>{try{let f=new URL(g.url,"http://localhost"),y=String(g.headers["content-type"]||"").toLowerCase(),w=await Zo(g),_=w,x=f.searchParams.get("realm")||"global";if(!(y.includes("application/zip")||y.includes("application/octet-stream")||w.length>=2&&w[0]===80&&w[1]===75)){let B=w.toString("utf8");if(y.includes("application/json")||B.trim().startsWith("{"))try{let L=JSON.parse(B);L.defaultRealm&&(x=L.defaultRealm),L.base64Zip?_=Buffer.from(L.base64Zip,"base64"):typeof L.content=="string"?_=L.content:_=B}catch{_=B}else _=B}let E=await qo(_,i,s,x);b(),T(m,200,E)}catch(f){T(m,400,{ok:!1,error:`\u6279\u91CF\u5BFC\u5165\u5931\u8D25: ${f.message}`})}}},{path:"/plugins/dsh-workbuddy2api/accounts/export.zip",handler:async(g,m)=>{let f=Ko(i),y=new Date().toISOString().slice(0,10);m.writeHead(200,{"Content-Type":"application/zip","Content-Disposition":`attachment; filename="workbuddy2api-backup-${y}.zip"`,"Content-Length":String(f.length)}),m.end(f)}},{path:"/plugins/dsh-workbuddy2api/accounts/admin",handler:async(g,m)=>{try{let f=await H(g),{uid:y,action:w}=f,_=i.get(y);if(!_){T(m,404,{ok:!1,error:"\u8D26\u53F7\u672A\u627E\u5230"});return}if(w==="enable"){i.setDisabled(y,!1,""),t.clearCooldown(y),T(m,200,{ok:!0,message:`\u5DF2\u542F\u7528\u8D26\u53F7 ${_.account.nickname}`});return}if(w==="manualEnable"){i.setManualDisabled(y,!1,""),T(m,200,{ok:!0,message:`\u5DF2\u89E3\u9664\u8D26\u53F7 ${_.account.nickname} \u624B\u52A8\u505C\u7528`});return}if(w==="disable"){i.setManualDisabled(y,!0,f.reason||"\u624B\u52A8\u505C\u7528"),T(m,200,{ok:!0,message:`\u5DF2\u624B\u52A8\u505C\u7528\u8D26\u53F7 ${_.account.nickname}`});return}if(w==="revive"||w==="clearCooldown"){i.reviveAccount(y),t.clearCooldown(y),T(m,200,{ok:!0,message:`\u5DF2\u590D\u6D3B\u5E76\u89E3\u9664 ${_.account.nickname} \u81EA\u52A8\u7981\u7528/\u51B7\u5374\u72B6\u6001`});return}if(w==="refresh"){_.auth?.refreshToken&&(await s.refreshToken(_),i.upsert(_)),t.clearCooldown(y),b(y);let x=await k(_,!0);T(m,200,{ok:!0,message:"Token \u4E0E\u79EF\u5206\u5DF2\u5237\u65B0",balance:x});return}if(w==="trial"){let x=await _e(_,s);b(y),T(m,x.ok?200:400,x);return}T(m,400,{ok:!1,error:`\u672A\u77E5\u7BA1\u63A7\u52A8\u4F5C: ${w}`})}catch(f){T(m,500,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/accounts/update_token",handler:async(g,m)=>{try{let f=await H(g),{uid:y,accessToken:w,refreshToken:_}=f,x=i.get(y);if(!x){T(m,404,{ok:!1,error:"\u8D26\u53F7\u672A\u627E\u5230"});return}let S=String(w||"").trim(),E=String(_||"").trim();if(!S&&!E){T(m,400,{ok:!1,error:"\u5FC5\u987B\u63D0\u4F9B\u65B0 Access Token \u6216 Refresh Token"});return}let B=i.updateAccountToken(y,S||x.auth.accessToken,E||x.auth.refreshToken);B.auth.refreshToken&&!S&&(await s.refreshToken(B),i.upsert(B)),t.clearCooldown(y),b(y);let L=await k(B,!0);T(m,200,{ok:!0,message:`\u5DF2\u66F4\u65B0\u5E76\u6551\u6D3B\u8D26\u53F7 ${B.account.nickname}`,balance:L})}catch(f){T(m,400,{ok:!1,error:`\u51ED\u8BC1\u66F4\u65B0\u5931\u8D25: ${f.message}`})}}},{path:"/plugins/dsh-workbuddy2api/accounts/clear-all-cooldowns",handler:async(g,m)=>{let f=t.clearAllCooldowns();T(m,200,{ok:!0,cleared:f,message:`\u5DF2\u6E05\u7406 ${f} \u6761\u7194\u65AD\u51B7\u5374\u8BB0\u5F55`})}},{path:"/plugins/dsh-workbuddy2api/accounts/refresh-all",handler:async(g,m)=>{let f=await t.refreshAllTokens(!1);b(),T(m,200,{ok:!0,...f})}},{path:"/plugins/dsh-workbuddy2api/oauth/start",handler:async(g,m)=>{try{let f=await H(g),y=await Uo(f.realm||"cn",s);T(m,200,{ok:!0,...y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/oauth/poll",handler:async(g,m)=>{try{let f=await H(g),y=await Fo(f.realm||"cn",f.state,i,s),w=y.account?.uid||y.account?.account?.uid||"";y.success&&w&&(y.balance?(d.set(w,{data:y.balance,fetchedAt:Date.now()}),t.updateAccountCredits(w,y.balance.remain,y.balance.expiringRemain,y.balance.earliestExpireAt),t.reenableIfCredits(w,y.balance.remain)):b(w)),T(m,200,{ok:!0,...y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/invite/info",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("uid")||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}try{let _=await Wo(w,s);T(m,200,{ok:!0,uid:y,info:_})}catch(_){T(m,500,{ok:!1,message:_.message})}}},{path:"/plugins/dsh-workbuddy2api/invite/bind",handler:async(g,m)=>{let f=await H(g),y=f.uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await jo(w,f.inviteCode,s);b(w.account.uid),T(m,_.ok?200:400,_)}},{path:"/plugins/dsh-workbuddy2api/account/proxy",handler:async(g,m)=>{let f=await H(g),y=String(f.uid||"").trim(),w=String(f.proxy||"").trim();if(!y){T(m,400,{ok:!1,error:"\u7F3A\u5C11 uid"});return}if(w)try{let S=new URL(w);if(!["http:","https:","socks5:","socks5h:"].includes(S.protocol)){T(m,400,{ok:!1,error:`\u4E0D\u652F\u6301\u7684\u4EE3\u7406\u534F\u8BAE ${S.protocol}`});return}}catch{T(m,400,{ok:!1,error:"\u65E0\u6548\u7684\u4EE3\u7406 URL"});return}let _=i.get(y);if(!_){T(m,404,{ok:!1,error:"\u672A\u627E\u5230\u8BE5\u8D26\u53F7"});return}_.proxy=w,_.auth&&(_.auth.proxy=w),i.upsert(_);let x="";if(w)try{let S=new URL(w);(S.username||S.password)&&(S.username="***",S.password=""),x=S.toString()}catch{x="***"}T(m,200,{ok:!0,uid:y,hasProxy:!!w,proxy:x})}},{path:"/plugins/dsh-workbuddy2api/checkin/history",handler:async(g,m)=>{let f=new Date(Date.now()+288e5).toISOString().slice(0,10),w=(r?r.getAll():{}).schedule?.checkinHours||[0,9,13,18,21],_=i.getAll().map(S=>{let E=t.checkinRecords?.get(S.account.uid)||u.get(S.account.uid);return{uid:S.account.uid,nickname:S.account.nickname||"",realm:S.auth?.realm==="global"?"global":"cn",disabled:!!S.disabled,checkin:E&&E.date===f?E:null}}),x=Array.isArray(t.checkinHistory)?[...t.checkinHistory].reverse():[];T(m,200,{ok:!0,hours:w,pendingToday:t.hasPendingCNCheckinToday?.()||0,retryIntervalMinutes:30,accounts:_,history:x})}},{path:"/plugins/dsh-workbuddy2api/checkin",handler:async(g,m)=>{let f=await H(g);if(f.all){let _=i.getAll().filter(S=>!S.disabled),x=[];for(let S of _)try{let E=await ce(S);h(S.account.uid,E),x.push({uid:S.account.uid,nickname:S.account.nickname,...E})}catch(E){let B={ok:!1,status:"FAIL",message:E.message};h(S.account.uid,B),x.push({uid:S.account.uid,nickname:S.account.nickname,...B})}t.recordCheckinRun?.("manual",x),b(),T(m,200,{ok:!0,results:x,message:`\u5DF2\u5B8C\u6210 ${x.length} \u4E2A\u8D26\u53F7\u7B7E\u5230\u5DE1\u68C0`});return}let y=f.uid&&i.get(f.uid)||i.getActive();if(!y){T(m,400,{ok:!1,message:"\u65E0\u53EF\u7528\u8D26\u53F7"});return}let w=await ce(y);h(y.account.uid,w),t.recordCheckinRun?.("manual_single",[{uid:y.account.uid,nickname:y.account.nickname,...w}]),b(y.account.uid),T(m,200,w)}},{path:"/plugins/dsh-workbuddy2api/trial/batch",handler:async(g,m)=>{let f=i.getAll().filter(w=>!t.isAccountUnavailable(w)&&w.auth?.realm==="global"),y=[];for(let w of f)try{let _=await _e(w,s);y.push({uid:w.account.uid,nickname:w.account.nickname,..._})}catch(_){y.push({uid:w.account.uid,nickname:w.account.nickname,ok:!1,error:_.message})}b(),T(m,200,{ok:!0,results:y})}},{path:"/plugins/dsh-workbuddy2api/usage",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("date")||"";T(m,200,{ok:!0,stats:a.getStats(n.getModelCatalogMap(),y),inFlightRequests:t.getInFlightRequests()})}},{path:"/plugins/dsh-workbuddy2api/logs",handler:async(g,m)=>{T(m,200,{ok:!0,logs:a.getRecentLogs(),inFlight:t.getInFlightRequests()})}},{path:"/plugins/dsh-workbuddy2api/playground/chat",handler:async(g,m)=>{let f=await H(g);if(!f||!f.messages){T(m,400,{ok:!1,error:"\u8BF7\u6C42\u4F53\u7F3A\u5C11 messages"});return}await n.executeChatPipeline(g,m,f,"chat",f.model)}},{path:"/plugins/dsh-workbuddy2api/dsh/check",handler:async(g,m)=>{let f=i.dshHome||process.env.DSH_HOME||ze.default.join(ea.default.homedir(),".dsh"),y=ze.default.join(f,"profiles","desktop","package.json"),w=ze.default.join(f,"profiles","desktop","cordis.patch.yml"),x=`http://127.0.0.1:${n.actualPort||n.preferredPort||7863}/v1`,S=!1,E=!1,B="";try{if(Ee.default.existsSync(y)&&(S=!!JSON.parse(Ee.default.readFileSync(y,"utf8")).dependencies?.["dsh-workbuddy2api"]),Ee.default.existsSync(w)){let L=Ee.default.readFileSync(w,"utf8");E=L.includes(x),B=L.split(/\r?\n/).slice(0,60).join(`
`)}}catch{}T(m,200,{ok:!0,dshHome:f,installedInProfile:S,baseUrlMatched:E,expectedBaseUrl:x,patchPath:w,patchPreview:B})}},{path:"/plugins/dsh-workbuddy2api/dsh/sync",handler:async(g,m)=>{let f=i.dshHome||process.env.DSH_HOME||ze.default.join(ea.default.homedir(),".dsh"),y=ze.default.join(f,"profiles","desktop","cordis.patch.yml"),_=`http://127.0.0.1:${n.actualPort||n.preferredPort||7863}/v1`;try{let x=Ee.default.existsSync(y)?Ee.default.readFileSync(y,"utf8"):"";x.includes("baseURL:")&&(x=x.replace(/(workbuddy:[\s\S]*?baseURL:\s*).*/,`$1${_}`)),Ee.default.mkdirSync(ze.default.dirname(y),{recursive:!0}),Ee.default.writeFileSync(y,x,"utf8"),T(m,200,{ok:!0,message:`\u5DF2\u540C\u6B65 baseURL -> ${_}`,expectedBaseUrl:_})}catch(x){T(m,500,{ok:!1,error:x.message})}}},{path:"/plugins/dsh-workbuddy2api/stats/reset",handler:async(g,m)=>{a.reset(),T(m,200,{ok:!0,message:"\u7528\u91CF\u8D26\u672C\u5DF2\u91CD\u7F6E"})}},{path:"/plugins/dsh-workbuddy2api/models",handler:async(g,m)=>{if(g.method==="POST"){let f=await H(g),y={};Array.isArray(f.enabledModels)&&(y.enabledModels=f.enabledModels,n.enabledModels=new Set(f.enabledModels)),f.aliases&&typeof f.aliases=="object"&&(y.aliases=f.aliases,n.modelAliases={...ve,...f.aliases}),Array.isArray(f.freeModels)&&(y.freeModels=f.freeModels),f.modelRoutes&&typeof f.modelRoutes=="object"&&(y.modelRoutes=f.modelRoutes),typeof f.autoFreeEnabled=="boolean"&&(y.autoFreeEnabled=f.autoFreeEnabled);let w=r?r.update(y):y;T(m,200,{ok:!0,enabledModels:w.enabledModels||Array.from(n.enabledModels),aliases:w.aliases||n.modelAliases,freeModels:w.freeModels||[],modelRoutes:w.modelRoutes||{},autoFreeEnabled:w.autoFreeEnabled!==!1})}else{let f=v();T(m,200,{ok:!0,models:n.getMergedModels(!0),enabledModels:f.enabledModels||Array.from(n.enabledModels),aliases:{...ve,...f.aliases||{}},freeModels:f.freeModels||[],modelRoutes:f.modelRoutes||{},autoFreeEnabled:f.autoFreeEnabled!==!1})}}},{path:"/plugins/dsh-workbuddy2api/models/discover",handler:async(g,m)=>{let f=await n.refreshDiscoveredModels();T(m,200,{ok:!0,models:f,discoveredCount:n.discoveredModels?.length||0})}},{path:"/plugins/dsh-workbuddy2api/config",handler:async(g,m)=>{if(!r){T(m,501,{ok:!1,error:"ConfigStore \u672A\u521D\u59CB\u5316"});return}if(g.method==="POST"){let f=await H(g),y=r.update(f);typeof f.proxy=="string"&&(s.proxy=f.proxy),typeof f.maxInFlightCN=="number"&&(t.maxInFlightCN=y.maxInFlightCN),typeof f.maxInFlightGlobal=="number"&&(t.maxInFlightGlobal=y.maxInFlightGlobal),typeof f.queueTimeoutMs=="number"&&(t.queueTimeoutMs=y.queueTimeoutMs),T(m,200,{ok:!0,config:y})}else T(m,200,{ok:!0,config:r.getAll()})}},{path:"/plugins/dsh-workbuddy2api/travel/status",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("uid")||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await dt(w),x=await It(w);T(m,200,{ok:!0,uid:y,buddy:_,travel:x})}},{path:"/plugins/dsh-workbuddy2api/travel/depart",handler:async(g,m)=>{let f=await H(g),y=f.uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await Et(w,f.locationId||4);T(m,200,_)}},{path:"/plugins/dsh-workbuddy2api/travel/claim",handler:async(g,m)=>{let f=await H(g),y=f.uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await cs(w,f.recordId);b(w.account.uid),T(m,200,_)}},{path:"/plugins/dsh-workbuddy2api/travel/adopt",handler:async(g,m)=>{let y=(await H(g)).uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}if(w.auth?.realm==="global"){T(m,400,{ok:!1,message:"\u4EC5\u56FD\u5185\u7248\u8D26\u53F7\u652F\u6301\u732B\u732B\u7CFB\u7EDF"});return}await ls(w);let _=await Xe(w);!_.ok&&_.incomplete&&(await Pt(w,5),_=await Xe(w));let x=await dt(w);b(w.account.uid),T(m,200,{..._,buddy:x})}},{path:"/plugins/dsh-workbuddy2api/travel/run",handler:async(g,m)=>{let y=(await H(g)).uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await Ye(w);b(w.account.uid);let x=_.results?.actions||[],S=_.status==="ok"?x.map(E=>E.message).filter(Boolean).join("\uFF1B")||"\u732B\u732B\u65C5\u884C\u5DE1\u68C0\u5B8C\u6210":_.detail||_.reason||"\u732B\u732B\u5DE1\u68C0\u8DF3\u8FC7\u6216\u5931\u8D25";T(m,200,{ok:_.status==="ok",summary:S,..._})}},{path:"/plugins/dsh-workbuddy2api/travel/run-all",handler:async(g,m)=>{let f=await t.runAllTravel();b(),T(m,200,{ok:!0,results:f,message:`\u5DF2\u5B8C\u6210 ${f.length} \u4E2A\u56FD\u5185\u7248\u8D26\u53F7\u732B\u732B\u65C5\u884C\u5DE1\u68C0`})}},{path:"/plugins/dsh-workbuddy2api/growth/status",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("uid")||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await Lt(w),x=await pt(w),S=_.redemptionStatus||{},E=[{tier:"7d",label:"7\u5929\u8FDE\u767B\u793C",status:S.tier_7d_status||"locked"},{tier:"14d",label:"14\u5929\u8FDE\u767B\u793C",status:S.tier_14d_status||"locked"},{tier:"28d",label:"28\u5929\u8FDE\u767B\u793C",status:S.tier_28d_status||"locked"}];T(m,200,{ok:!0,uid:y,streak:_,tiers:E,chances:x,chancesRemaining:x})}},{path:"/plugins/dsh-workbuddy2api/growth/redeem",handler:async(g,m)=>{let f=await H(g),y=f.uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=f.tier||"7d",x=await ys(w,_);b(w.account.uid),T(m,200,x)}},{path:"/plugins/dsh-workbuddy2api/growth/makeup",handler:async(g,m)=>{let y=(await H(g)).uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await ws(w),x={no_cards:"\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u8865\u7B7E\u5361",no_missed_day:"\u6628\u65E5\u5DF2\u6253\u5361\u6216\u65E0\u9700\u8865\u7B7E",skipped_global:"\u56FD\u9645\u7248\u8D26\u53F7\u65E0\u8FDE\u767B\u8865\u7B7E\u4F53\u7CFB"};T(m,200,{..._,message:_.message||x[_.reason]||"\u8865\u7B7E\u68C0\u67E5\u5B8C\u6210"})}},{path:"/plugins/dsh-workbuddy2api/growth/gift",handler:async(g,m)=>{let y=(await H(g)).uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await Pt(w,5),x=await Be(w),S=await Pe(w),E=(x.ok&&x.credit||0)+(S.ok&&S.credit||0);b(w.account.uid),T(m,200,{ok:!!(_.ok||x.ok||S.ok),totalCredits:E,items:[{name:"\u5BF9\u8BDD\u6D3B\u8DC3\u4E0A\u62A5",..._},{name:"\u65B0\u624B\u793C\u5305",...x},{name:"\u6D3B\u52A8\u8865\u507F",...S}],message:`\u6D3B\u8DC3\u4E0E\u793C\u5305\u5DE1\u68C0\u5B8C\u6210\uFF0C\u7D2F\u8BA1\u83B7\u5F97 +${E} \u79EF\u5206`})}},{path:"/plugins/dsh-workbuddy2api/growth/claim-all",handler:async(g,m)=>{let f=await H(g);if(f.all){let x=await t.runAllWelfare();b(),T(m,200,{ok:!0,results:x,message:`\u5DF2\u5B8C\u6210 ${x.length} \u4E2A\u8D26\u53F7\u7684\u5168\u5957\u798F\u5229\u4E0E\u6210\u957F\u4EFB\u52A1`});return}let y=f.uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await Dt(w);b(w.account.uid),T(m,200,{ok:!0,uid:y,result:_,message:_.summary})}},{path:"/plugins/dsh-workbuddy2api/growth/lottery/draw",handler:async(g,m)=>{let y=(await H(g)).uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await ks(w),x=await pt(w);b(w.account.uid),T(m,200,{ok:!0,uid:y,result:_,remainingChances:x})}},{path:"/plugins/dsh-workbuddy2api/tasks/list",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("uid")||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await ut(w);T(m,200,{ok:!0,uid:y,tasks:_})}},{path:"/plugins/dsh-workbuddy2api/tasks/run",handler:async(g,m)=>{let f=await H(g);if(f.all){let x=i.getAll().filter(E=>!E.disabled&&E.auth?.realm!=="global"),S=[];for(let E of x){try{let B=await He(E);S.push({uid:E.account.uid,nickname:E.account.nickname,ok:!0,result:B})}catch(B){S.push({uid:E.account.uid,nickname:E.account.nickname,ok:!1,error:B.message})}await new Promise(B=>setTimeout(B,800))}b(),T(m,200,{ok:!0,results:S});return}let y=f.uid||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await He(w);b(w.account.uid),T(m,200,{ok:!0,uid:y,result:_})}},{path:"/plugins/dsh-workbuddy2api/school/status",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("uid")||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let _=await Ot(w);T(m,200,{ok:!!_?.ok,uid:y,status:_})}},{path:"/plugins/dsh-workbuddy2api/school/run",handler:async(g,m)=>{let f=await H(g),y={lightUp:f.lightUp!==!1,claim:f.claim!==!1,draw:f.draw!==!1};if(f.all){let S=await t.runAllSchool(y);b(),T(m,200,{ok:!0,results:S});return}let w=f.uid||i.activeUid,_=i.get(w);if(!_){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}let x=await Nt(_,y);b(_.account.uid),T(m,200,{ok:!!x?.ok,uid:w,result:x})}},{path:"/plugins/dsh-workbuddy2api/tasks/nightcat",handler:async(g,m)=>{if(!Ze()){T(m,200,{ok:!1,inWindow:!1,results:[],message:"\u5F53\u524D\u4E0D\u5728\u6DF1\u591C\u732B\u732B\u4EFB\u52A1\u65F6\u95F4\u7A97\u53E3\uFF08\u9700\u5317\u4EAC\u65F6\u95F4 23:00\u201308:00\uFF09"});return}let y=await t.runAllNightCat();b(),T(m,200,{ok:!0,inWindow:!0,results:y,message:`\u5DF2\u5B8C\u6210 ${y.length} \u4E2A\u56FD\u5185\u7248\u8D26\u53F7\u6DF1\u591C\u732B\u732B\u5DE1\u68C0`})}},{path:"/plugins/dsh-workbuddy2api/balance",handler:async(g,m)=>{let y=new URL(g.url,"http://localhost").searchParams.get("uid")||i.activeUid,w=i.get(y);if(!w){T(m,404,{ok:!1,message:"\u8D26\u53F7\u672A\u627E\u5230"});return}try{let _=await k(w,!0);T(m,200,{ok:!0,uid:y,balance:_})}catch(_){T(m,500,{ok:!1,error:_.message})}}},{path:"/plugins/dsh-workbuddy2api/auth/me",handler:async(g,m)=>{if(!l){T(m,200,{ok:!0,hasPassword:!1,authenticated:!0,user:{username:"admin",role:"admin"}});return}let f=v(),y=l.checkWebAuth(g);T(m,200,{ok:!0,hasPassword:l.hasWebPassword(),authenticated:y.ok,allowRegister:!!f.allowRegister,user:y.ok?y.user:null})}},{path:"/plugins/dsh-workbuddy2api/auth/login",handler:async(g,m)=>{if(!l){T(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}try{let f=await H(g),y=ft(g),{token:w,user:_}=l.authenticate(f.username||"admin",f.password||"",y);m.setHeader("Set-Cookie",`${je.cookieName}=${encodeURIComponent(w)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7*86400}`),T(m,200,{ok:!0,user:_,token:w})}catch(f){T(m,401,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/auth/logout",handler:async(g,m)=>{l?.logout(g),m.setHeader("Set-Cookie",`${je.cookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`),T(m,200,{ok:!0})}},{path:"/plugins/dsh-workbuddy2api/auth/register",handler:async(g,m)=>{if(!l){T(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}if(!v().allowRegister){T(m,403,{ok:!1,error:"\u7BA1\u7406\u5458\u5DF2\u5173\u95ED\u81EA\u52A9\u6CE8\u518C\u529F\u80FD"});return}try{let y=await H(g),w=l.createUser({username:y.username,password:y.password,role:"user"});T(m,200,{ok:!0,user:w})}catch(y){T(m,400,{ok:!1,error:y.message})}}},{path:"/plugins/dsh-workbuddy2api/user/apikey/reset",handler:async(g,m)=>{if(!l){T(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}let f=l.checkWebAuth(g);if(!f.ok||!f.user){T(m,401,{ok:!1,error:"\u8BF7\u5148\u767B\u5F55"});return}if(f.user.role!=="admin"&&f.user.username!=="admin"){T(m,403,{ok:!1,error:"\u6743\u9650\u4E0D\u8DB3\uFF1A\u5206\u4EAB\u8D26\u6237\u6216\u666E\u901A\u7528\u6237\u7684 API Key \u4EC5\u9650\u7BA1\u7406\u5458\u91CD\u7F6E"});return}let y=l.resetUserApiKey(f.user.username);T(m,200,{ok:!0,apiKey:y.apiKey,user:y})}},{path:"/plugins/dsh-workbuddy2api/config/password",handler:async(g,m)=>{if(!l){T(m,501,{ok:!1,error:"UserManager \u672A\u521D\u59CB\u5316"});return}let f=await H(g),y=l.setAdminPassword(String(f.password||""));T(m,200,{ok:!0,...y,message:y.hasPassword?"\u63A7\u5236\u53F0\u767B\u5F55\u5BC6\u7801\u5DF2\u66F4\u65B0\u542F\u7528":"\u63A7\u5236\u53F0\u5BC6\u7801\u5DF2\u6E05\u9664\uFF08\u5355\u673A\u514D\u5BC6\u6A21\u5F0F\uFF09"})}},{path:"/plugins/dsh-workbuddy2api/config/ip_whitelist",handler:async(g,m)=>{if(g.method==="GET"){let f=v();T(m,200,{ok:!0,ipWhitelist:f.ipWhitelist,detectedIPs:qs(),clientIP:ft(g)});return}try{let f=await H(g),{normalized:y}=zs(Array.isArray(f.allowedIPs)?f.allowedIPs:[]),w={enabled:!!f.enabled,allowedIPs:y,allowLocalhost:f.allowLocalhost!==!1},_=r?r.update({ipWhitelist:w}):{ipWhitelist:w};T(m,200,{ok:!0,ipWhitelist:_.ipWhitelist,message:"IP \u767D\u540D\u5355\u89C4\u5219\u5DF2\u4FDD\u5B58\u5E76\u5373\u65F6\u751F\u6548"})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/config/alerts",handler:async(g,m)=>{if(g.method==="GET"){let S=v();T(m,200,{ok:!0,alerts:S.alerts,history:c?.history||[]});return}let f=await H(g),y=Array.isArray(f.webhooks)?f.webhooks.map(S=>String(S).trim()).filter(Boolean):String(f.webhooksText||"").split(/[\r\n,;]+/).map(S=>S.trim()).filter(Boolean),w=Array.isArray(f.events)&&f.events.length>0?f.events:["ban","401","cooling","low_credit"],_={enabled:!!f.enabled,webhooks:y,events:w,minCredit:Math.max(0,Number(f.minCredit??50)||0)},x=r?r.update({alerts:_}):{alerts:_};T(m,200,{ok:!0,alerts:x.alerts,message:"Webhook \u98CE\u63A7\u544A\u8B66\u914D\u7F6E\u5DF2\u4FDD\u5B58"})}},{path:"/plugins/dsh-workbuddy2api/config/alerts/test",handler:async(g,m)=>{if(!c){T(m,501,{ok:!1,error:"AlertManager \u672A\u521D\u59CB\u5316"});return}let f=await c.sendTestAlert();T(m,f.ok?200:400,{...f,history:c.history,message:f.ok?"\u6D4B\u8BD5\u544A\u8B66\u5DF2\u6210\u529F\u63A8\u9001":"\u6D4B\u8BD5\u544A\u8B66\u63A8\u9001\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Webhook \u5730\u5740"})}},{path:"/plugins/dsh-workbuddy2api/config/schedule",handler:async(g,m)=>{let f=await H(g),y=r?r.update({schedule:f.schedule,autoCheckin:f.autoCheckin,autoTravel:f.autoTravel,autoTasks:f.autoTasks,autoRefreshToken:f.autoRefreshToken}):f;T(m,200,{ok:!0,config:y,message:"\u81EA\u52A8\u5316\u6392\u7A0B\u8BBE\u7F6E\u5DF2\u4FDD\u5B58"})}},{path:"/plugins/dsh-workbuddy2api/admin/users",handler:async(g,m)=>{if(!l){T(m,200,{ok:!0,users:[],allowRegister:!1});return}let f=v();T(m,200,{ok:!0,users:l.listUsers(),allowRegister:!!f.allowRegister})}},{path:"/plugins/dsh-workbuddy2api/admin/users/create",handler:async(g,m)=>{try{let f=await H(g),y=l.createUser(f);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/toggle",handler:async(g,m)=>{try{let f=await H(g),y=l.toggleUser(f.username,f.disabled);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/role",handler:async(g,m)=>{try{let f=await H(g),y=l.setUserRole(f.username,f.role);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/quota",handler:async(g,m)=>{try{let f=await H(g),y=l.setUserQuota(f.username,f.dailyCreditLimit,f.rpm);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/permissions",handler:async(g,m)=>{try{let f=await H(g),y=l.setUserPermissions(f.username,f);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/reset_password",handler:async(g,m)=>{try{let f=await H(g),y=l.resetUserPassword(f.username,f.password);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/reset_key",handler:async(g,m)=>{try{let f=await H(g),y=l.resetUserApiKey(f.username);T(m,200,{ok:!0,user:y})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/users/delete",handler:async(g,m)=>{try{let f=await H(g);l.deleteUser(f.username),T(m,200,{ok:!0})}catch(f){T(m,400,{ok:!1,error:f.message})}}},{path:"/plugins/dsh-workbuddy2api/admin/system/allow_register",handler:async(g,m)=>{let f=await H(g),y=r?r.update({allowRegister:!!f.allowRegister}):f;T(m,200,{ok:!0,allowRegister:!!y.allowRegister})}},{path:"/plugins/dsh-workbuddy2api/system/update/check",handler:async(g,m)=>{let f=await zr();T(m,200,f)}}],D=new Set(["/plugins/dsh-workbuddy2api/auth/me","/plugins/dsh-workbuddy2api/auth/login","/plugins/dsh-workbuddy2api/auth/logout","/plugins/dsh-workbuddy2api/auth/register","/plugins/dsh-workbuddy2api/public/status"]),C=new Set(["/plugins/dsh-workbuddy2api/status","/plugins/dsh-workbuddy2api/usage","/plugins/dsh-workbuddy2api/logs","/plugins/dsh-workbuddy2api/models","/plugins/dsh-workbuddy2api/playground/chat","/plugins/dsh-workbuddy2api/user/apikey/reset"]),M=new Map(A.map(g=>[g.path,g.handler])),R=async(g,m,f)=>{let y=M.get(f);if(!y)return!1;try{if(l&&!D.has(f)){let w=l.checkWebAuth(g);if(g._wbSessionUser=w.user,!w.ok)return T(m,401,{ok:!1,authRequired:!0,error:"\u8BF7\u5148\u767B\u5F55\u63A7\u5236\u53F0"}),!0;if(w.user?.role!=="admin"&&!C.has(f))return T(m,403,{ok:!1,error:"\u4EC5\u7BA1\u7406\u5458\u53EF\u6267\u884C\u6B64\u64CD\u4F5C"}),!0}await y(g,m)}catch(w){m.headersSent||T(m,500,{ok:!1,error:w.message})}return!0};return n&&(n.setPluginRouterHandler(R),n.setPortalHandler(async(g,m)=>(m.headersSent||m.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),m.end(Vo({port:n.actualPort||n.preferredPort,version:se})),!0)),n.setDashboardHandler(async(g,m)=>(m.headersSent||m.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),m.end(Vt({port:n.actualPort||n.preferredPort})),!0))),o?.effect&&o.effect(()=>{let g=[];if(o.webServer&&typeof o.webServer.register=="function")for(let m of A)try{let f=o.webServer.register({kind:"exact",path:m.path,handler:m.handler});f&&g.push(f)}catch{}return()=>{for(let m of g)try{m()}catch{}}},"dsh-workbuddy2api web routes"),{routes:A,handlePluginRoute:R}}function en(o={}){let e=o.rawConfig||{},t=o.dshHome?{dshHome:o.dshHome}:void 0,s=new St(e,t),a=s.getAll(),n=o.dshHome||s.dshHome,r=new Ct({dshHome:n,authDir:o.authDir??a.authDir,skipDiscovery:!!o.skipDiscovery}),l=new Jt({configStore:s}),c=new je({configStore:s,dshHome:n}),i=new Ft({configStore:s,dshHome:n,proxy:o.proxy??a.proxy,onTokenRefresh:M=>r.upsert(M)}),d=new $t(r,{client:i,configStore:s,alertManager:l,dshHome:n,maxInFlightCN:a.maxInFlightCN,maxInFlightGlobal:a.maxInFlightGlobal,queueTimeoutMs:a.queueTimeoutMs}),u=new Wt({dshHome:n}),p=o.port??a.gatewayPort,h=new Kt(d,i,u,{configStore:s,userManager:c,alertManager:l,port:p,apiKey:a.apiKey,aliases:a.aliases,enabledModels:a.enabledModels}),k=Qo(o.ctx||null,{scheduler:d,client:i,ledger:u,loopback:h,configStore:s,userManager:c,alertManager:l}),b=null,v=null,I=!1,A=o.logger||console;async function D(){if(I)return h.actualPort||p;I=!0;let M=await h.start();return h.refreshDiscoveredModels().catch(()=>{}),d.startAutoRoutines(),!o.skipInitialWelfare&&!o.skipDiscovery&&(v=setTimeout(()=>{d.syncAllCredits().catch(()=>{})},300),v.unref&&v.unref()),a.autoCheckin!==!1&&!o.skipInitialWelfare&&(b=setTimeout(async()=>{try{A?.info?.("[workbuddy2api] \u542F\u52A8\u6BCF\u65E5\u5168\u6C60\u798F\u5229\u4E0E\u6D3B\u52A8\u8865\u507F\u515C\u5E95\u5DE1\u68C0...");let R=await d.runDailyWelfareCatchup();if(R?.skipped)A?.info?.(`[workbuddy2api] \u4ECA\u65E5 (${R.date}) \u5DF2\u5B8C\u6210\u5168\u6C60\u798F\u5229\u4E0E\u8865\u507F\u5DE1\u68C0`);else if(Array.isArray(R)){let g=R.reduce((m,f)=>m+Number(f.totalCreditsGained||0),0);A?.info?.(`[workbuddy2api] \u5168\u6C60\u798F\u5229\u4E0E\u8865\u507F\u5DE1\u68C0\u5B8C\u6210: ${R.length} \u4E2A\u8D26\u53F7\uFF0C\u7D2F\u8BA1\u83B7\u5F97 +${g} \u79EF\u5206`)}}catch(R){A?.warn?.(`[workbuddy2api] \u542F\u52A8\u81EA\u52A8\u5316\u4F8B\u884C\u4EFB\u52A1\u8B66\u544A: ${R.message}`)}},2500),b.unref&&b.unref()),M}function C(){v&&(clearTimeout(v),v=null),b&&(clearTimeout(b),b=null),d.stopAutoRoutines(),h.stop(),I=!1}return{dshHome:n,configStore:s,store:r,alertManager:l,userManager:c,client:i,scheduler:d,ledger:u,loopback:h,routesInfo:k,start:D,stop:C}}var sa=$(require("node:http")),tn=$(require("node:fs")),sn=$(require("node:path"));function qr(o,e={}){let t=`http://127.0.0.1:${o}`;return`<script>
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
</script>`}function aa(o,e,t={}){let s=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src http://127.0.0.1:* http://localhost:*; img-src * data: blob:;">`,a=qr(e,t),n=o;return n.includes("</head>")?n=n.replace("</head>",`${s}
${a}
</head>`):n=`${s}
${a}
${n}`,n}function Kr(o,e,t={},s=null){return new Promise((a,n)=>{let r={...t.headers||{}};s&&s.size>0&&!r.cookie&&!r.Cookie&&(r.Cookie=[...s.entries()].map(([c,i])=>`${c}=${i}`).join("; "));let l=sa.default.request({host:"127.0.0.1",port:o,path:e,method:t.method||"GET",headers:r},c=>{if(s&&Array.isArray(c.headers["set-cookie"]))for(let d of c.headers["set-cookie"]){let u=String(d).split(";")[0],p=u.indexOf("=");if(p>0){let h=u.slice(0,p).trim(),k=u.slice(p+1).trim();k?s.set(h,k):s.delete(h)}}let i=[];c.on("data",d=>i.push(d)),c.on("end",()=>a({status:c.statusCode||200,headers:c.headers,body:Buffer.concat(i)})),c.on("error",n)});l.setTimeout(3e4,()=>l.destroy(new Error("Request timeout"))),l.on("error",n),t.body&&l.write(t.body),l.end()})}function oa(o,e,t,s=[]){let a=new Map,n=o.onDidReceiveMessage(async r=>{if(!r||typeof r.type!="string")return;let l=t();if(r.type==="wb2a:fetch"){let c={...r.headers||{}};a.size>0&&!c.cookie&&!c.Cookie&&(c.Cookie=[...a.entries()].map(([d,u])=>`${d}=${u}`).join("; "));let i=sa.default.request({host:"127.0.0.1",port:l,path:r.path||"/",method:r.method||"GET",headers:c},d=>{if(Array.isArray(d.headers["set-cookie"]))for(let p of d.headers["set-cookie"]){let h=String(p).split(";")[0],k=h.indexOf("=");if(k>0){let b=h.slice(0,k).trim(),v=h.slice(k+1).trim();v?a.set(b,v):a.delete(b)}}let u={};for(let[p,h]of Object.entries(d.headers))typeof h=="string"?u[p]=h:Array.isArray(h)&&(u[p]=h.join(", "));o.postMessage({type:"wb2a:fetch-start",reqId:r.reqId,status:d.statusCode||200,statusText:d.statusMessage||"",headers:u}),d.on("data",p=>{o.postMessage({type:"wb2a:fetch-chunk",reqId:r.reqId,b64:Buffer.from(p).toString("base64")})}),d.on("end",()=>{o.postMessage({type:"wb2a:fetch-end",reqId:r.reqId})}),d.on("error",p=>{o.postMessage({type:"wb2a:fetch-err",reqId:r.reqId,error:p.message})})});i.setTimeout(18e4,()=>i.destroy(new Error("Gateway request timeout"))),i.on("error",d=>{o.postMessage({type:"wb2a:fetch-err",reqId:r.reqId,error:d.message})}),r.body&&i.write(r.body),i.end();return}if(r.type==="wb2a:openExternal"&&r.url){e.env.openExternal(e.Uri.parse(String(r.url)));return}if(r.type==="wb2a:copyText"&&r.text!==void 0){await e.env.clipboard.writeText(String(r.text)),e.window.showInformationMessage(`\u5DF2\u590D\u5236 ${r.label||"\u5185\u5BB9"}`);return}if(r.type==="wb2a:confirm"){let c=await e.window.showWarningMessage(String(r.message||"\u786E\u8BA4\u7EE7\u7EED\u64CD\u4F5C\u5417\uFF1F"),{modal:!0},"\u786E\u5B9A");o.postMessage({type:"wb2a:dialog-res",reqId:r.reqId,value:c==="\u786E\u5B9A"});return}if(r.type==="wb2a:prompt"){let c=await e.window.showInputBox({prompt:String(r.message||""),value:r.defaultValue!==void 0?String(r.defaultValue):""});o.postMessage({type:"wb2a:dialog-res",reqId:r.reqId,value:c===void 0?null:c});return}if(r.type==="wb2a:exportZip"){try{let c=await Kr(l,"/plugins/dsh-workbuddy2api/accounts/export.zip",{method:"GET"},a);if(c.status>=400){e.window.showErrorMessage("\u5BFC\u51FA\u8D26\u53F7\u5907\u4EFD\u5931\u8D25: HTTP "+c.status);return}let i=new Date().toISOString().slice(0,10),d=await e.window.showSaveDialog({defaultUri:e.Uri.file(sn.default.join(process.env.USERPROFILE||process.env.HOME||process.cwd(),`workbuddy2api-backup-${i}.zip`)),filters:{"ZIP Archive":["zip"]}});d?.fsPath&&(tn.default.writeFileSync(d.fsPath,c.body),e.window.showInformationMessage(`\u5DF2\u5BFC\u51FA\u8D26\u53F7\u5907\u4EFD\u81F3: ${d.fsPath}`))}catch(c){e.window.showErrorMessage(`\u5BFC\u51FA\u5907\u4EFD\u5931\u8D25: ${c.message}`)}return}r.type==="wb2a:command"&&typeof r.command=="string"&&r.command.startsWith("workbuddy2api.")&&e.commands.executeCommand(r.command,...Array.isArray(r.args)?r.args:[])});return s.push(n),n}function an(o={}){let e=o.port||7863,t=o.mode||"embedded",s=o.version||"1.3.8";return`<!DOCTYPE html>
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
</html>`}function Jr(o){return new Promise(e=>{let t=Zt.default.get({host:"127.0.0.1",port:o,path:"/health",timeout:1500},s=>{let a=[];s.on("data",n=>a.push(n)),s.on("end",()=>{try{let n=JSON.parse(Buffer.concat(a).toString("utf8"));e(n&&n.service==="dsh-workbuddy2api"?n:null)}catch{e(null)}})});t.on("error",()=>e(null)),t.on("timeout",()=>{t.destroy(),e(null)})})}function Vr(o){return new Promise(e=>{let t=Zt.default.get({host:"127.0.0.1",port:o,path:"/plugins/dsh-workbuddy2api/public/status",timeout:2500},s=>{let a=[];s.on("data",n=>a.push(n)),s.on("end",()=>{try{e(JSON.parse(Buffer.concat(a).toString("utf8")))}catch{e(null)}})});t.on("error",()=>e(null)),t.on("timeout",()=>{t.destroy(),e(null)})})}var Yt=null;async function Xr(o){let e=W.window.createOutputChannel("WorkBuddy 2API");o.subscriptions.push(e);let t=null,s="stopped",a=7863,n=null,r=null,l=null,c=W.window.createStatusBarItem(W.StatusBarAlignment.Right,100);c.command="workbuddy2api.openConsole",c.text="$(zap) WB2API \u542F\u52A8\u4E2D...",c.tooltip="WorkBuddy 2API \u591A\u8D26\u53F7\u7F51\u5173\uFF08\u70B9\u51FB\u6253\u5F00\u5B8C\u6574\u63A7\u5236\u53F0\uFF09",c.show(),o.subscriptions.push(c);function i(){let b={mode:s,port:a,version:se};n&&n.webview.postMessage({type:"wb2a:ext-update",state:b}),r&&r.webview.postMessage({type:"wb2a:ext-update",state:b})}async function d(){if(s==="stopped"){c.text="$(circle-slash) WB2API \u672A\u542F\u52A8",c.tooltip="WorkBuddy 2API \u7F51\u5173\u672A\u542F\u52A8 (\u70B9\u51FB\u542F\u52A8\u5E76\u6253\u5F00\u63A7\u5236\u53F0)";return}let b=await Vr(a);if(b&&b.ok){let v=typeof b.remain=="number"&&b.remain>0?b.remain>=1e4?`${(b.remain/1e3).toFixed(1)}k`:String(b.remain):null;if(c.text=`$(zap) WB2API :${a} \xB7 ${b.healthy||0}/${b.total||0}\u53F7${v?` \xB7 $(database) ${v}`:""}`,typeof W.MarkdownString=="function"){let I=new W.MarkdownString;I.isTrusted=!0,I.supportHtml=!0,I.appendMarkdown(`### \u26A1 WorkBuddy 2API \u7F51\u5173\u670D\u52A1

`),I.appendMarkdown(`- **\u8FD0\u884C\u6A21\u5F0F**: \`${s==="attached"?"\u5916\u90E8\u7F51\u5173\u63A5\u7BA1":"\u5185\u7F6E\u7F51\u5173\u8FD0\u884C"}\`
`),I.appendMarkdown(`- **\u670D\u52A1\u7AEF\u53E3**: \`127.0.0.1:${a}\`
`),I.appendMarkdown(`- **\u53EF\u7528\u8D26\u53F7**: \`${b.healthy||0} / ${b.total||0}\` \u4E2A\u6B63\u5E38\u5728\u7EBF
`),typeof b.remain=="number"&&I.appendMarkdown(`- **\u5168\u6C60\u79EF\u5206**: **${b.remain.toLocaleString()}** \u79EF\u5206
`),b.cooling>0&&I.appendMarkdown(`- **\u7194\u65AD\u4FDD\u62A4**: \`${b.cooling}\` \u4E2A\u8D26\u53F7\u5904\u4E8E\u51B7\u5374\u964D\u7EA7
`),I.appendMarkdown(`
---
`),I.appendMarkdown("[\u{1F5A5}\uFE0F \u6253\u5F00\u63A7\u5236\u53F0](command:workbuddy2api.openConsole) &nbsp;|&nbsp; [\u{1F310} \u6D4F\u89C8\u5668\u6253\u5F00](command:workbuddy2api.openBrowser) &nbsp;|&nbsp; [\u{1F4CB} \u590D\u5236\u63A5\u5165\u914D\u7F6E](command:workbuddy2api.copyEndpoints) &nbsp;|&nbsp; [\u{1F4C5} \u5168\u6C60\u7B7E\u5230](command:workbuddy2api.checkinAll)"),c.tooltip=I}else c.tooltip=`WorkBuddy 2API (${s==="attached"?"\u5916\u90E8\u63A5\u7BA1":"\u5185\u7F6E\u8FD0\u884C"}) | \u5065\u5EB7 ${b.healthy}/${b.total} | \u70B9\u51FB\u6253\u5F00\u5168\u529F\u80FD\u63A7\u5236\u53F0`}else c.text=`$(zap) WB2API :${a}`,c.tooltip=`WorkBuddy 2API \u7F51\u5173\u8FD0\u884C\u4E8E :${a} (\u70B9\u51FB\u6253\u5F00\u63A7\u5236\u53F0)`}async function u(b=!1){let v=W.workspace.getConfiguration("workbuddy2api"),I=v.get("autoStart",!0),A=v.get("port",7863),D=A===0?0:Number(A)||7863,C=String(v.get("dshHome","")||"").trim()||void 0,M=String(v.get("proxy","")||"").trim()||void 0;b&&t&&(t.stop(),t=null,s="stopped");let R=D>0?await Jr(D):null;if(R)return a=Number(R.port||D),s="attached",e.appendLine(`[gateway] \u68C0\u6D4B\u5230\u5DF2\u6709\u670D\u52A1\u8FD0\u884C\u4E8E 127.0.0.1:${a}\uFF0C\u5DF2\u65E0\u7F1D\u63A5\u7BA1\u5171\u4EAB`),await d(),i(),a;if(!I&&!b)return a=D,s="stopped",await d(),a;try{t=en({dshHome:C,port:D,proxy:M,skipInitialWelfare:!1,logger:{info:g=>e.appendLine(`[INFO] ${g}`),warn:g=>e.appendLine(`[WARN] ${g}`),error:(g,m)=>e.appendLine(`[ERR] ${g} ${m?.message||""}`)}}),a=await t.start(),s="embedded",e.appendLine(`[gateway] \u5185\u7F6E\u7F51\u5173\u542F\u52A8\u6210\u529F: http://127.0.0.1:${a}`)}catch(g){s="stopped",e.appendLine(`[ERR] \u5185\u7F6E\u7F51\u5173\u542F\u52A8\u5931\u8D25: ${g.message}`),W.window.showErrorMessage(`WorkBuddy 2API \u7F51\u5173\u542F\u52A8\u5931\u8D25: ${g.message}`)}return await d(),i(),a}function p(){return aa(Vt({port:a}),a,{mode:s,port:a,version:se})}function h(){if(r){r.reveal(W.ViewColumn.One);return}let b=W.window.createWebviewPanel("workbuddy2api.console","WorkBuddy 2API \u63A7\u5236\u53F0",W.ViewColumn.One,{enableScripts:!0,retainContextWhenHidden:!0});r=b,oa(b.webview,W,()=>a,o.subscriptions),b.webview.html=p(),b.onDidDispose(()=>{r===b&&(r=null)})}let k={resolveWebviewView(b){n=b,b.webview.options={enableScripts:!0},oa(b.webview,W,()=>a,o.subscriptions),b.webview.html=aa(an({port:a,mode:s,version:se}),a,{mode:s,port:a,version:se}),b.onDidDispose(()=>{n===b&&(n=null)})}};o.subscriptions.push(W.window.registerWebviewViewProvider("workbuddy2api.sidebarView",k,{webviewOptions:{retainContextWhenHidden:!0}})),o.subscriptions.push(W.commands.registerCommand("workbuddy2api.openConsole",async()=>{s==="stopped"&&await u(!1),h()}),W.commands.registerCommand("workbuddy2api.openBrowser",async()=>{s==="stopped"&&await u(!1),W.env.openExternal(W.Uri.parse(`http://127.0.0.1:${a}/console`))}),W.commands.registerCommand("workbuddy2api.refreshPool",async()=>{await d(),n&&n.webview.postMessage({type:"wb2a:ext-update",state:{mode:s,port:a}}),W.window.showInformationMessage(`WorkBuddy 2API \u72B6\u6001\u5DF2\u5237\u65B0 (:${a})`)}),W.commands.registerCommand("workbuddy2api.checkinAll",async()=>{s==="stopped"&&await u(!1);let b=Zt.default.request({host:"127.0.0.1",port:a,path:"/plugins/dsh-workbuddy2api/checkin",method:"POST",headers:{"Content-Type":"application/json"}},v=>{let I=[];v.on("data",A=>I.push(A)),v.on("end",()=>{try{let A=JSON.parse(Buffer.concat(I).toString("utf8"));W.window.showInformationMessage(A.message||"\u5168\u6C60\u6BCF\u65E5\u7B7E\u5230\u5B8C\u6210")}catch{W.window.showInformationMessage("\u5168\u6C60\u6BCF\u65E5\u7B7E\u5230\u5DF2\u89E6\u53D1")}})});b.write(JSON.stringify({all:!0})),b.end()}),W.commands.registerCommand("workbuddy2api.copyEndpoints",async()=>{let b=await W.window.showQuickPick([{label:"\u590D\u5236 OpenAI Chat / Codex Base URL",value:`http://127.0.0.1:${a}/v1`},{label:"\u590D\u5236 Claude Code (Anthropic) \u73AF\u5883\u53D8\u91CF (PowerShell)",value:`$env:ANTHROPIC_BASE_URL="http://127.0.0.1:${a}" ; $env:ANTHROPIC_API_KEY="sk-local"`},{label:"\u590D\u5236 Web \u63A7\u5236\u53F0\u5730\u5740",value:`http://127.0.0.1:${a}/console`}],{placeHolder:"\u9009\u62E9\u8981\u590D\u5236\u7684\u63A5\u5165\u914D\u7F6E"});b&&(await W.env.clipboard.writeText(b.value),W.window.showInformationMessage(`\u5DF2\u590D\u5236: ${b.label}`))}),W.commands.registerCommand("workbuddy2api.restartGateway",async()=>{await u(!0),r&&(r.webview.html=p()),W.window.showInformationMessage(`WorkBuddy 2API \u5DF2\u5C31\u7EEA (${s==="attached"?"\u63A5\u7BA1\u5916\u90E8\u7F51\u5173":"\u5185\u7F6E\u8FD0\u884C"} :${a})`)})),await u(!1),l=setInterval(()=>{d().catch(()=>{})},2e4),l.unref&&l.unref(),Yt={getPort:()=>a,getMode:()=>s,dispose:()=>{l&&(clearInterval(l),l=null),t&&s==="embedded"&&(t.stop(),t=null),s="stopped"}}}function Yr(){Yt&&(Yt.dispose(),Yt=null)}0&&(module.exports={activate,deactivate});
