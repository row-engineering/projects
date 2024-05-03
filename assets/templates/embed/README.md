## Integrating your code with Rest of World

### HTML

* You'll find a starter index file in this directory, which will include basic tags for the `<head>`. *Note the link to the stylesheet containing our site fonts.*

### JavaScript

Each embed should handle two things in its JavaScript: 
* Sending us its height using `parent.postMessage`
  * e.g. `parent.postMessage(document.body.clientHeight, '*')`
  * Remember to add a resize listener and re-send the document height when it changes
    ```
    window.addEventListener('resize', function() {
      parent.postMessage(document.body.clientHeight, '*')
    });
    ```
* Checking the embed URL for the dark mode parameter (`?dark=1`) and adjusting styling accordingly
  ```
  const params = new URLSearchParams(location.search)
  if (params.get('dark') === '1') {
    document.body.classList.add('dark-mode')
  }
  
### CSS

* The editor you're working with should communicate the color palette we'll be using for the page your embed will live in. You can find more information on our color palettes here: https://restofworld.org/style-guide/#color.
* Regardless of the page palette, we have four standard grey colors used throughout our site. Where possible, it's nice to stay consistent with these.
    ```
    charcoal:  #111111;
    basalt:    #262626;
    ash:       #555555;
    pumice:    #CACACA;
    ```

### Assets & performance

For any assets that might go into the embed itself (as opposed to fallback images, etc.), please be mindful of file size. Our standard is to use images at 2x the resolution they’ll be displayed, so if the largest an image will be displayed is 100px, the original file should only be around 200px. We also like to run images through an optimizer like [ImageOptim](https://imageoptim.com/mac) to reduce the file size even further.

### Pushing to GitHub and viewing your code

* You should be given access to our [GitHub repo](https://github.com/row-engineering/projects) for custom projects. Someone one our team will tell you which directory contains the code for the project you're contributing to, e.g. `/2024/facial-recognition/`.
* Within the project directory, create an `embeds/` subdirectory and add your HTML, JS, CSS and any asset files there (no need to upload screenshots or social images—we’ll add those within our CMS). Within `embeds/`, you can use any kind of file structure that works best for you.
* Once you’ve pushed up your initial code, let our team know and we will add the embeds to a test article/page in our [staging environment](https://restofworld.xyz/). After that, you’ll be able to push up your latest code and view changes on our staging site without depending on our team to make any updates.
    * The password for viewing our staging environment is `oxfordcomma!`
    
    
That should be all the information you need to get started! If any questions arise, please don't hesitate to reach out—we're happy to support.
