
/* Freeform */
var row100Video = {
    run: function(){
        console.log('Freeform video');
        if (window.r.isMobile()) {
            return;
        }
        var targetEl = document.querySelectorAll('.bs');
        for (const element of targetEl) {
            var link = element.querySelector('.bs__link') || false;
            if (link) {
                if (link.href.indexOf('row100') > -1) {
                    this.insertVideo(element);
                }
            }
        }
    },
    insertVideo: function(parentEl){
        var el = parentEl.querySelector('figure .image__wrapper');
        if (el) {
            el.innerHTML = `<style>
        #featured-video-player {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
            pointer-events: none;
            overflow: hidden;
            border: 1px solid var(--bright);
        }
        #featured-video-player iframe {
            width: 100%;
            height: 100%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%,-50%);
        }
        @media (max-width: 460px) {
            #featured-video-player {
                border: 0;
            }
        }
        </style>
        <div id="featured-video-player">
            <iframe src="https://player.vimeo.com/video/708731361?h=44c73071ee&autoplay=1&amp;loop=1&amp;autopause=0&amp;background=1" frameborder="0" allow="autoplay; fullscreen" allowfullscreen="">
            </iframe>
        </div>`;
        }
    }
};
row100Video.run();
