# Changes

1. Copied remote logo file to local, replaced:
https://uploads-ssl.webflow.com/5a45cf227b791a00019c7aa8/5f18a0824a154b1f2dfd65d4_Asset%2015%203.png
to
images/row-logo.png

1A:

Make logo clickable
<div class="homescreen-header"><a href="/"><img src="images/row-logo.png" loading="lazy" width="auto" height="auto" alt="" class="logo"></a></div>

1C

Replace




2. Copied remote file to local, replaced 2 image paths:
https://uploads-ssl.webflow.com/5a45cf227b791a00019c7aa8/5f6a26ff32c9ea75afa7c858_IMG-20200804-WA0019.jpg
to
images/1-homescreen-medical-intern.jpg

3. Modify url path in CSS file, in two places...
 
.seperator-div {
	min-height: 15px;
	background-image: url('../images/o1-cedilla.png');
	background-position: 50% 50%;
	background-size: contain;
  }

  to 
  
  .seperator-div {
	min-height: 15px;
	background-image: url('./images/o1-cedilla.png');
	background-position: 50% 50%;
	background-size: contain;
  }

4. Add CSS to Post CSS field

#content {
  visibility: hidden;
}

.author a {
    text-transform: uppercase;
}

#Introduction,
.interview-wrapper {
    max-width: 960px;
    margin-right: auto;
    margin-left: auto;
}

.chapter-list a {
  border-bottom: 0;
}

div.contributors {
    max-width: 620px;
    margin: 0 auto 40px auto;
	font-family: "Input Mono", sans-serif;
}


.publish-date {
  text-transform: uppercase;
}

.footer-recirc h2 {
  margin-top: 2px;
}

5. Update font-names...

Replace "Inputmono" with "Input Mono"

"Input Mono",SFMono-Regular,"Roboto Mono","Lucida Console",Monaco,Courier,monospace

Replace "GT Seactra Book" with "GT Sectra"

6. Update font on L268

<div class="contributors" style="font-family: 'Input Mono';">

7. Add HTMNK to index


	<style>
	#back-to-top {
		cursor: pointer;
		-webkit-transition: opacity 1s ease-in-out;
		-moz-transition: opacity 1s ease-in-out;
		-ms-transition: opacity 1s ease-in-out;
		-o-transition: opacity 1s ease-in-out;
		 opacity: 0;
	}
	.below-the-fold #back-to-top {
		 opacity: 1;
	}
	</style>
	<div class="backtotop" id="back-to-top">
		<div class="text-block-146">
			<span>Back to top</span>
		</div>
	</div>

