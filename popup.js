
document.getElementById("captureBtn").addEventListener("click",()=>{
    chrome.tabs.captureVisibleTab(null,{format:"png"},(image)=>{
        const link=document.createElement("a");
        link.href=image;
        link.download="screenshort.png";
        link.click();
    });
});