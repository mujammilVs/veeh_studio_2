import React, { useState, useEffect } from 'react';

const Exterior = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  useEffect(() => {
    // Load external scripts (simulating the original script tags)
    const loadScripts = () => {
      // This would typically be done with a proper script loading strategy
      console.log('Scripts would be loaded here');
    };

    loadScripts();
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSideMenu = () => {
    setIsSideMenuOpen(!isSideMenuOpen);
  };

  return (
    <div className="arki-minimal-container">
      {/* Mobile Header */}
      <div className="arki-mobile-header-wrap">
        <div className="arki-mobile-header arki-header-background arki-style-slide arki-sticky-mobile-navigation" id="arki-mobile-header">
          <div className="arki-mobile-header-container arki-container clearfix">
            <div className="arki-logo arki-item-pdlr">
              <div className="arki-logo-inner">
                <a className="arki-fixed-nav-logo" href="index.html">
                  <img src="upload/logo.png" alt="" width="82" height="25" title="logo" />
                </a>
                <a className="arki-orig-logo" href="index.html">
                  <img src="upload/logo.png" alt="" width="82" height="25" title="logo" />
                </a>
              </div>
            </div>
            <div className="arki-mobile-menu-right">
              <div className="arki-mobile-menu">
                <a 
                  className={`arki-mm-menu-button arki-mobile-menu-button arki-mobile-button-hamburger ${isMobileMenuOpen ? 'active' : ''}`}
                  href="#arki-mobile-menu"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMobileMenu();
                  }}
                >
                  <span></span>
                </a>
                <div 
                  className={`arki-mm-menu-wrap arki-navigation-font ${isMobileMenuOpen ? 'active' : ''}`} 
                  id="arki-mobile-menu" 
                  data-slide="right"
                >
                  {/* Mobile navigation content would go here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="arki-body-outer-wrapper">
        <div className="arki-body-wrapper clearfix arki-with-frame">
          {/* Header */}
          <header className="arki-header-wrap arki-header-style-plain arki-style-menu-right arki-sticky-navigation arki-style-fixed" data-navigation-offset="75">
            <div className="arki-header-background"></div>
            <div className="arki-header-container arki-container">
              <div className="arki-header-container-inner clearfix">
                <div className="arki-logo arki-item-pdlr">
                  <div className="arki-logo-inner">
                    <a className="arki-fixed-nav-logo" href="index.html">
                      <img src="upload/logo.png" alt="" width="82" height="25" title="logo" />
                    </a>
                    <a className="arki-orig-logo" href="index.html">
                      <img src="upload/logo.png" alt="" width="82" height="25" title="logo" />
                    </a>
                  </div>
                </div>
                <div className="arki-navigation arki-item-pdlr clearfix">
                  <div className="arki-main-menu" id="arki-main-menu">
                    {/* Navigation content would go here */}
                    <div className="arki-navigation-slide-bar arki-navigation-slide-bar-style-2 arki-left" 
                      data-size-offset="0" data-width="19px" id="arki-navigation-slide-bar"></div>
                  </div>
                  <div className="arki-main-menu-right-wrap clearfix">
                    <div 
                      className={`arki-side-content-menu-button ${isSideMenuOpen ? 'active' : ''}`}
                      onClick={toggleSideMenu}
                    >
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Page Title */}
          <div className="arki-page-title-wrap arki-style-custom arki-center-align">
            <div className="arki-header-transparent-substitute"></div>
            <div className="arki-page-title-overlay"></div>
            <div className="arki-page-title-container arki-container">
              <div className="arki-page-title-content arki-item-pdlr">
                <h1 className="arki-page-title">Exterior Design</h1>
                <div className="arki-page-caption">We're an architecture firm helping growing organizations.</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="arki-page-wrapper" id="arki-page-wrapper">
            <div className="gdlr-core-page-builder-body">
              {/* Content sections would go here */}
            </div>
          </div>

          {/* Footer */}
          <footer>
            <div className="arki-footer-wrapper">
              <div className="arki-footer-container arki-container clearfix">
                <div className="arki-footer-column arki-item-pdlr arki-column-20">
                  <div id="text-1" className="widget widget_text arki-widget">
                    <div className="textwidget">
                      <div><img className="alignnone size-full wp-image-14474" src="upload/white-logox2-1.png" alt="" width="82" /></div>
                      <div></div>
                      <div style={{maxWidth: '290px', marginBottom: '30px', marginTop: '30px'}}>
                        We work closely with clients to gain an understanding of your desires both philoso phical and practical.
                      </div>
                      <p>
                        <span style={{color: '#ffffff'}}>
                          Copyright ©2021 GoodLayers.<br />
                          All Rights Reserved.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="arki-footer-column arki-item-pdlr arki-column-20">
                  <div id="text-6" className="widget widget_text arki-widget">
                    <h1 className="arki-widget-title">Contact</h1>
                    <span className="clear"></span>
                    <div className="textwidget">
                      <p className="p1">
                        <span className="s1">2334 Peterson Street Kingston UK London<br /> </span>
                      </p>
                      <p className="p1">
                        <span className="s1">T. +44 1123-2234-21<br /> </span>
                      </p>
                      <p className="p1">
                        <span className="s1">E. <a href="#" className="__cf_email__">test@gmail.com</a></span>
                      </p>
                      <p className="p1"></p>
                    </div>
                  </div>
                </div>
                <div className="arki-footer-column arki-item-pdlr arki-column-20">
                  <div id="text-2" className="widget widget_text arki-widget">
                    <h1 className="arki-widget-title">Follow Us</h1>
                    <span className="clear"></span>
                    <div className="textwidget">
                      <p>
                        <a href="#"><i className="fa fa-facebook-f" style={{color: '#ffffff', marginLeft: '3px', marginRight: '17px'}}></i>Facebook</a><br />
                        <span className="gdlr-core-space-shortcode" style={{marginTop: '-10px'}}></span><br />
                        <a href="#"><i className="fa fa-twitter" style={{color: '#ffffff', marginRight: '13px'}}></i>Twitter</a><br />
                        <span className="gdlr-core-space-shortcode" style={{marginTop: '-10px'}}></span><br />
                        <a href="#"><i className="fa fa-pinterest-p" style={{color: '#ffffff', marginLeft: '3px', marginRight: '15px'}}></i>Pinterest</a><br />
                        <span className="gdlr-core-space-shortcode" style={{marginTop: '-10px'}}></span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Side Menu */}
      <div id="arki-side-content-menu" className={isSideMenuOpen ? 'active' : ''}>
        <i 
          className="arki-side-content-menu-close ion-android-close"
          onClick={toggleSideMenu}
        ></i>
        {/* Side menu content would go here */}
      </div>

      {/* Styles */}
      <style jsx>{`
        .arki-minimal-container {
          font-family: inherit;
        }
        
        .arki-mobile-header-wrap {
          display: none;
        }
        
        @media (max-width: 768px) {
          .arki-mobile-header-wrap {
            display: block;
          }
        }
        
        .arki-mm-menu-wrap {
          display: none;
        }
        
        .arki-mm-menu-wrap.active {
          display: block;
        }
        
        #arki-side-content-menu {
          display: none;
          position: fixed;
          top: 0;
          right: 0;
          width: 300px;
          height: 100%;
          background: #fff;
          z-index: 1000;
          padding: 40px;
          overflow-y: auto;
          transform: translateX(100%);
          transition: transform 0.3s ease;
        }
        
        #arki-side-content-menu.active {
          display: block;
          transform: translateX(0);
        }
        
        .arki-side-content-menu-close {
          position: absolute;
          top: 20px;
          right: 20px;
          font-size: 24px;
          cursor: pointer;
        }
        
        .arki-side-content-menu-button span,
        .arki-mobile-button-hamburger span {
          display: block;
          position: relative;
          width: 20px;
          height: 2px;
          background: #000;
          margin: 4px 0;
          transition: all 0.3s;
        }
        
        .arki-side-content-menu-button.active span:nth-child(1),
        .arki-mobile-button-hamburger.active span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        
        .arki-side-content-menu-button.active span:nth-child(2),
        .arki-mobile-button-hamburger.active span:nth-child(2) {
          opacity: 0;
        }
        
        .arki-side-content-menu-button.active span:nth-child(3),
        .arki-mobile-button-hamburger.active span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }
      `}</style>
    </div>
  );
};

export default Exterior;