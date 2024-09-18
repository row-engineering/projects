## Integrating your code with Rest of World

### HTML

* You'll find a starter index file in this directory, which will include basic tags for the `<head>`. It makes use of the `<base>` tag be used throughout the document for relative URLs. Its already set to use our CDN.

The standard HTML also contains a reference to generic CSS and a basic JS file hosted on our server. These files will be versioned so as not to break older embeds as we make changes. The latest version is 'v1'.

For reference:
* [/wp-content/projects/assets/templates/embed/index.html](https://restofworld.test/wp-content/projects/assets/templates/embed/index.html)

This example, within 'embed' directory, includes references to JS and CSS files that are built from these sources:
* [embed/v1/main.js](https://restofworld.test/wp-content/projects/assets/templates/embed/v1/main.js)
* [embed/v1/main.scss](https://restofworld.test/wp-content/projects/assets/templates/embed/v1/main.scss)

Within our regular stories, embedded content is lazy-loaded ahead of scrolling into view.

### JavaScript

Each embed should handle two things in its JavaScript: 
* Sending us its height using `parent.postMessage`
  * e.g. `parent.postMessage(<MESSAGE>, '<ORIGIN>')`
  * Remember to add a resize listener and re-send the document height when it changes
    ```
    window.addEventListener('resize', function() {
      parent.postMessage(<MESSAGE>, '<ORIGIN>')
    });
    ```
* Checking the embed URL for the dark mode parameter (`?dark=1`) and adjusting styling accordingly
  ```
  const params = new URLSearchParams(location.search)
  if (params.get('dark') === '1') {
    document.body.classList.add('dark-mode')
  }

#### Global
In the JS we also set a global variable, `window._row`, with useful information:

`cdn`
The CDN should be used when referencing any static assets (images, fonts, video, audio, etc.) that are hosted on our site. In not-Production envionrments this will default to the domain that the embed is running on.

`env`
On our site we have three different enviorment values (_dev_, _staging_, and _prod_) but here this only indicates if you are on production server or not, in which case it will return `prod`.

`id`
This will be based on the embeds filename. For `2024/dir/your-example.html` the id is `your-example`. This is also used in any postMessage communications so we can ensure the correct embed (if more than one) is referenced.

#### Let Us Know
If you plan to not use the JS file please let us know the reason. Its permissible to inline parts of this JS as needed and disragard the file. Our main concern is that if the CDN host were to change this JS allows a central place to update that. Likewise, we may look to add analytics based behavior in the future.

### CSS

* The editor you're working with should communicate the color palette we'll be using for the page your embed will live in. You can find more information on our color palettes here: https://restofworld.org/style-guide/#color.
* Regardless of the page palette, we have four standard grey colors used throughout our site. Where possible, it's nice to stay consistent with these.
    ```
    charcoal:  #111111;
    basalt:    #262626;
    ash:       #555555;
    pumice:    #CACACA;
    ```

### Fonts

You can directly include our fonts into your project using this Stylesheet:

https://restofworld.org/wp-content/themes/orbis/static-assets/external/fonts.css

We care about how the fonts are used. You can find directions here: https://restofworld.org/style-guide/#typography

The one thing to note is that instead of "GT Sectra" we use Gerogia (syetem font) instead. The [style guide](https://restofworld.org/style-guide/#typography) has not been updated to reflect that yet.

### Assets & Performance

For any assets that might go into the embed itself (as opposed to fallback images, etc.), please be mindful of file size. Our standard is to use images at 2x the resolution they’ll be displayed, so if the largest an image will be displayed is 100px, the original file should only be around 200px.

We also like to run images through an optimizer like [ImageOptim](https://imageoptim.com/mac) to reduce the file size even further.

### Never Ever

* Do not reference external resources
  * You must never link to libraries, frameworks, or assets that are not hosted on our site
  * Let us know if a 3rd-party library needs to be hosted
* Do not use fonts other than our included fonts
* Do not use absolute paths
  * Relative paths should work fine in most cases
  * JS generated links should include the CDN variable

We cannot imagine exceptions but the universe is an amazing place so talk to us if something comes up.

#### 

### Pushing to GitHub and viewing your code

* You should be given access to our [GitHub repo](https://github.com/row-engineering/projects) for custom projects. Someone one our team will tell you which directory contains the code for the project you're contributing to, e.g. `/2024/facial-recognition/`.
* Within the project directory, create an `embeds/` subdirectory and add your HTML, JS, CSS and any asset files there (no need to upload screenshots or social images—we’ll add those within our CMS). Within `embeds/`, you can use any kind of file structure that works best for you.
* Once you’ve pushed up your initial code, let our team know and we will add the embeds to a test article/page in our Staging environment. After that, you’ll be able to push up your latest code and view changes on our staging site without depending on our team to make any updates. Ask for details.

That should be all the information you need to get started! If any questions arise, please don't hesitate to reach out—we're happy to support.
