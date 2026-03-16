function locomotiveAnimation(){
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true,
        // for tablet smooth
        tablet: {smooth: true},
        // for mobile
        smartphone: { smooth: true },
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main",{
        scrollTop(value){
            return arguments.length
            ? locoScroll.scrollTo(value, 0,0)
            : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect(){
            return{
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });
    ScrollTrigger.addEventListener("refresh",() => locoScroll.update());
    ScrollTrigger.refresh();
}

function navAnimation(){
    var nav = document.querySelector("nav")
nav.addEventListener("mouseenter", function(){
    let t1 = gsap.timeline()

    t1.to("#nav-bottom",{
        height: "20vh"
    })
    t1.to(".nav-part2 h5", {
        display: "block",
        duration:0.1
    })
    t1.to(".nav-part2 h5 span", {
        y:0,
        stagger: {
            amount:0.6
        }
    })
})
nav.addEventListener("mouseleave", function(){
    let t1 = gsap.timeline()
    t1.to(".nav-part2 h5 span", {
        y:25,
        stagger: {
            amount:0.2
        }
    })
    t1.to(".nav-part2 h5",{
        display: "none",
        duration:0.1
    })
    t1.to("#nav-bottom", {
        height: 0,
        duration:0.2
    }
)
})
}

function page2Animation(){
var rightElems = document.querySelectorAll(".right-elem")

rightElems.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        // elem.childNodes[3].style.opacity = 1
        gsap.to(elem.childNodes[3],{
            opacity:1,
            scale:1
        })
    })
     elem.addEventListener("mouseleave",function(){
        // elem.childNodes[3].style.opacity = 1
        gsap.to(elem.childNodes[3],{
            opacity:0,
            scale:0
        })
    })
    elem.addEventListener("mousemove",function(dets){
        gsap.to(elem.childNodes[3], {
            x: dets.x - elem.getBoundingClientRect().x-70,
            y: dets.y- elem.getBoundingClientRect().y-120
        })
    })
})
}

function page3VideoAnimation(){
    var page3Center = document.querySelector(".page3-center")
var video = document.querySelector("#page3 video")

page3Center.addEventListener("click",function(){
    video.play()
    gsap.to(video,{
        transform:"scaleX(1) scaleY(1)",
        opacity: 1,
        borderRadius: 0
    })
})
video.addEventListener("click",function(){
    video.pause()
      gsap.to(video,{
        transform:"scaleX(0.7) scaleY(0)",
        opacity: 0,
        borderRadius: "30px"
    })

})
var sections = document.querySelectorAll(".sec-right")
sections.forEach(function(elem){
    // let video = elem.querySelector("video");
    // elem.addEventListener("mouseenter", function(){
    //     video.style.opacity = 1;
    //     video.muted = true
    //     video.play();
    // });
    // elem.addEventListener("mouseleave", function(){
    //     video.style.opacity = 0;
    //     video.pause();
    // })


    elem.addEventListener("mouseenter",function(){
        elem.childNodes[3].style.opacity = 1;
        elem.childNodes[3].muted = true
        elem.childNodes[3].play();
        // elem.childNodes[3].style.opacity = 1
        // elem.childNodes[3].play()
    })
    elem.addEventListener("mouseleave",function(){
        elem.childNodes[3].style.opacity = 0
        elem.childNodes[3].load()
    })
})
}

function page6Animations(){
    
    gsap.from("#btm6-part2 h4",{
    x:0,
    duration:1,
    scrollTrigger:{
        trigger:"#btm6-part2",
        scroller:"#main",
        // markers:true,
        start: "top 80%",
        end: "top 10%",
        scrub: true
    }
})
}

function loadingAnimation(){
    var t1 = gsap.timeline()
    gsap.from("#page1",{
        opacity:0,
        duration:0.2,
        delay: 0.2
    })
    t1.from("#page1",{
        transform:"scaleX(0.7) scaleY(0.2) translateY(80%)",
        borderRadius:"150px",
        duration: 2,
        ease:"expo.out"
    })
    t1.from("nav",{
        opacity: 0,
        delay: -0.2
    })
    t1.from("#page1 h1, #page1 p, #page1 div",{
        opacity:0,
        duration: 0.5,
        stagger: 0.2
    })
}

locomotiveAnimation()

page2Animation()

navAnimation()

page3VideoAnimation()

page6Animations()

loadingAnimation()















