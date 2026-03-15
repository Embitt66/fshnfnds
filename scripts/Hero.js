class Hero{
    selectors = {
        root: '[data-js-hero]',
        scroller: '[data-js-hero-scroller]',
    }
    
    constructor(){
        this.rootElement = document.querySelector(this.selectors.root)
        this.scrollerElements = this.rootElement.querySelectorAll(this.selectors.scroller)
        this.addAnimation()
    }
    
    addAnimation(){
        this.scrollerElements.forEach((scroller) => {
          const scrollerInner = scroller.querySelector(".scroller__inner");
          const scrollerContent = Array.from(scrollerInner.children);

      
          scrollerContent.forEach((item) => {
            const duplicatedItem = item.cloneNode(true);
            duplicatedItem.setAttribute("aria-hidden", true);
            scrollerInner.appendChild(duplicatedItem);
          });
        });
      }
}

export default Hero

