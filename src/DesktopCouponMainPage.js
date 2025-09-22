import { useState, useCallback } from 'react';
import styles from './DesktopCouponMainPage.module.css';
import translations from './translations';
import ContactFormModal from './ContactFormModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './ToastCustom.css';

// Import all images
import logoImage from './assets/images/logo-header.svg';
import heroMockup from './assets/images/mockup-hero.svg';
import iconMembers from './assets/images/member_management.png';
import iconEvent from './assets/images/event_management.png';
import iconMessage from './assets/images/annouce_management.png';
import iconShop from './assets/images/merchant_management.png';
import iconDonation from './assets/images/donate_management.png';
import iconDirectory from './assets/images/directory_management.png';
import iconLine from './assets/images/footer/icon_line.svg';
import iconFacebook from './assets/images/footer/icon_fb.svg';
import iconYoutube from './assets/images/footer/icon_youtube.svg';
import iconTwitter from './assets/images/footer/icon_x.svg';
import footerLogo from './assets/images/logo-header.svg';
import testimonialImage from './assets/images/testimonial.svg';
import mockupSection2 from './assets/images/mockup-section2.svg';
import mockupEvent from './assets/images/mockup-event.svg';
import object1 from './assets/images/object-1.svg';
import object2 from './assets/images/object-2.svg';
import object3 from './assets/images/object-3.svg';
import object4 from './assets/images/object-4.svg';
import object5 from './assets/images/object-5.svg';
import object6 from './assets/images/object-6.svg';

const DesktopCouponMainPage = () => {
      const [language, setLanguage] = useState('th');
      const [isModalOpen, setIsModalOpen] = useState(false);
      const t = translations[language];

      const onPricingPlanTextClick = useCallback(() => {
            console.log('Pricing plan clicked');
      }, []);

      const toggleLanguage = () => {
            setLanguage(prevLang => prevLang === 'th' ? 'en' : 'th');
      };

      const handleStartFreeClick = () => {
            setIsModalOpen(true);
      };

      const handleModalClose = (success) => {
            setIsModalOpen(false);
            if (success === true) {
                  toast.success(t.modal.success, {
                        position: "top-center",
                        autoClose: 4000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: false,
                        style: {
                              marginTop: '20px'
                        }
                  });
            } else if (success === false) {
                  toast.error(t.modal.error, {
                        position: "top-center",
                        autoClose: 4000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: false,
                        style: {
                              marginTop: '20px'
                        }
                  });
            }
      };

      return (
            <div className={styles.desktopCouponMainPage}>
                  <div className={styles.logoHeaderParent}>
                        <img className={styles.logoHeaderIcon} alt="Fello Logo" src={logoImage} />
                        <div className={styles.rightNavGroup}>
                              <div className={styles.button} onClick={handleStartFreeClick}>
                                    <div className={styles.text}>{t.nav.startFree}</div>
                              </div>
                              <div className={styles.languageSwitcher} onClick={toggleLanguage}>
                                    <span className={language === 'th' ? styles.active : ''}>TH</span>
                                    <span className={styles.divider}>|</span>
                                    <span className={language === 'en' ? styles.active : ''}>EN</span>
                              </div>
                        </div>
                  </div>
                  <div className={styles.content01}>
                        <div className={styles.contentLeft}>
                              <div className={styles.gettingStartedWithParent}>
                                    <div className={styles.gettingStartedWithContainer}>
                                          <p className={styles.p}>{t.hero.title1}</p>
                                          <p className={styles.p}>{t.hero.title2}</p>
                                    </div>
                                    <div className={styles.withLotsOf}>{t.hero.description}</div>
                              </div>
                              <div className={styles.button3} onClick={handleStartFreeClick}>
                                    <div className={styles.text}>{t.nav.startFree}</div>
                              </div>
                        </div>
                        <img className={styles.mockupHeroIcon} alt="Dashboard Preview" src={heroMockup} />
                  </div>
                  <div className={styles.objectParent}>
                        <img className={styles.objectIcon} alt="Partner Logo" src={object1} />
                        <img className={styles.objectIcon2} alt="Partner Logo" src={object2} />
                        <img className={styles.objectIcon3} alt="Partner Logo" src={object3} />
                        <img className={styles.objectIcon4} alt="Partner Logo" src={object4} />
                        <img className={styles.objectIcon5} alt="Partner Logo" src={object5} />
                        <img className={styles.objectIcon6} alt="Partner Logo" src={object6} />
                  </div>
                  <div className={styles.content02}>
                        <div className={styles.manageYourProjectsParent}>
                              <div className={styles.manageYourProjects}>{t.features.mainTitle}</div>
                              <div className={styles.withLotsOfContainer}>
                                    {t.features.description.map((desc, index) => (
                                          <p key={index} className={styles.p}>{desc}</p>
                                    ))}
                              </div>
                        </div>
                        <div className={styles.frameParent}>
                              <div className={styles.frameGroup}>
                                    <div className={styles.frameContainer}>
                                          <div className={styles.wrapper}>
                                                <b className={styles.b}>1</b>
                                          </div>
                                          <div className={styles.createAProjectParent}>
                                                <div className={styles.createAProject}>{t.features.step1.title}</div>
                                                <div className={styles.withLotsOf2}>{t.features.step1.desc}</div>
                                          </div>
                                    </div>
                                    <div className={styles.frameDiv}>
                                          <div className={styles.wrapper}>
                                                <b className={styles.b}>2</b>
                                          </div>
                                          <div className={styles.createAProjectParent}>
                                                <div className={styles.createAProject}>{t.features.step2.title}</div>
                                                <div className={styles.withLotsOf3}>{t.features.step2.desc}</div>
                                          </div>
                                    </div>
                                    <div className={styles.frameContainer}>
                                          <div className={styles.wrapper}>
                                                <b className={styles.b}>3</b>
                                          </div>
                                          <div className={styles.createAProjectParent}>
                                                <div className={styles.createAProject}>{t.features.step3.title}</div>
                                                <div className={styles.withLotsOf3}>{t.features.step3.desc}</div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.mockupSection2}>
                                    <img className={styles.mockupSection2} alt="Dashboard View" src={mockupSection2} />
                              </div>
                        </div>
                  </div>
                  <div className={styles.facts}>
                        <div className={styles.copy6Parent}>
                              <div className={styles.copy6}>
                                    <b className={styles.b4}>{t.stats.users.number}</b>
                                    <div className={styles.satisfactionRateFrContainer}>
                                          <p className={styles.p}>{t.stats.users.text1}</p>
                                          <p className={styles.p}>{t.stats.users.text2}</p>
                                    </div>
                              </div>
                              <div className={styles.copy6}>
                                    <b className={styles.b4}>{t.stats.uptime.number}</b>
                                    <div className={styles.satisfactionRateFrContainer}>
                                          <p className={styles.p}>{t.stats.uptime.text1}</p>
                                          <p className={styles.p}>{t.stats.uptime.text2}</p>
                                    </div>
                              </div>
                              <div className={styles.parent}>
                                    <b className={styles.b4}>{t.stats.rating.number}</b>
                                    <div className={styles.averageCustomerRatContainer}>
                                          <p className={styles.p}>{t.stats.rating.text1}</p>
                                          <p className={styles.p}>{t.stats.rating.text2}</p>
                                    </div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.desktopCouponMainPageInner}>
                        <div className={styles.manageYourProjectsGroup}>
                              <div className={styles.manageYourProjects2}>{t.services.title}</div>
                              <div className={styles.frameParent3}>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Member Management" src={iconMembers} />
                                          <div className={styles.marketingParent}>
                                                <div className={styles.marketing}>{t.services.member.title}</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>{t.services.member.desc1}</p>
                                                      <p className={styles.p}>{t.services.member.desc2}</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Event Management" src={iconEvent} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>{t.services.event.title}</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>{t.services.event.desc1}</p>
                                                      <p className={styles.p}>{t.services.event.desc2}</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Messaging System" src={iconMessage} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>{t.services.message.title}</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>{t.services.message.desc1}</p>
                                                      <p className={styles.p}>{t.services.message.desc2}</p>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.frameParent3}>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Shop" src={iconShop} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>{t.services.shop.title}</div>
                                                <div className={styles.jobs4}>
                                                      <p className={styles.p}>{t.services.shop.desc1}</p>
                                                      <p className={styles.p}>{t.services.shop.desc2}</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Donation" src={iconDonation} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>{t.services.donation.title}</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>{t.services.donation.desc1}</p>
                                                      <p className={styles.p}>{t.services.donation.desc2}</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Directory" src={iconDirectory} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>{t.services.directory.title}</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>{t.services.directory.desc1}</p>
                                                      <p className={styles.p}>{t.services.directory.desc2}</p>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.manageYourProjectsContainer}>
                        <div className={styles.manageYourProjects3}>{t.testimonials.title}</div>
                        <div className={styles.frameParent5}>
                              <div className={styles.frameWrapper}>
                                    <div className={styles.menThaiOnlyOneParent}>
                                          <img className={styles.menThaiOnlyOne} alt="Testimonial" src={testimonialImage} />
                                          <div className={styles.myNewSite}>{t.testimonials.item1.text}</div>
                                          <div className={styles.ianKleinWrapper}>
                                                <div className={styles.ianKlein}>{t.testimonials.item1.author}</div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.frameWrapper}>
                                    <div className={styles.menThaiOnlyOneParent}>
                                          <img className={styles.menThaiOnlyOne} alt="Testimonial" src={testimonialImage} />
                                          <div className={styles.myNewSite}>{t.testimonials.item2.text}</div>
                                          <div className={styles.ianKleinWrapper}>
                                                <div className={styles.ianKlein}>{t.testimonials.item2.author}</div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.frameWrapper}>
                                    <div className={styles.menThaiOnlyOneParent}>
                                          <img className={styles.menThaiOnlyOne} alt="Testimonial" src={testimonialImage} />
                                          <div className={styles.myNewSite}>{t.testimonials.item3.text}</div>
                                          <div className={styles.ianKleinWrapper}>
                                                <div className={styles.ianKlein}>{t.testimonials.item3.author}</div>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.footer09}>
                        <div className={styles.top}>
                              <div className={styles.groupParent}>
                                    <img className={styles.frameChild} alt="Fello Logo" src={footerLogo} />
                                    <b className={styles.simpleToolsStronger}>{t.footer.tagline}</b>
                              </div>
                              <div className={styles.iconLineParent}>
                                    <img className={styles.iconLine} alt="LINE" src={iconLine} />
                                    <img className={styles.iconYoutube} alt="YouTube" src={iconYoutube} />
                                    <img className={styles.iconYoutube} alt="Facebook" src={iconFacebook} />
                                    <img className={styles.iconYoutube} alt="Twitter" src={iconTwitter} />
                              </div>
                        </div>
                        <div className={styles.footer09Child} />
                        <div className={styles.bottom}>
                              <div className={styles.greelogix202xAllRightsR}>
                                    <div className={styles.greelogix202x}>{t.footer.copyright}</div>
                              </div>
                              <div className={styles.menu} />
                        </div>
                  </div>

                  <ContactFormModal
                        isOpen={isModalOpen}
                        onClose={handleModalClose}
                        language={language}
                        translations={t.modal}
                  />

                  <ToastContainer />
            </div>);
};

export default DesktopCouponMainPage;