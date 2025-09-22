import { FunctionComponent, useCallback } from 'react';
import styles from './DesktopCouponMainPage.module.css';

// Import all images
import logoImage from './assets/images/logo.svg';
import heroMockup from './assets/images/hero-mockup.svg';
import iconMembers from './assets/images/icon-members.svg';
import iconEvent from './assets/images/icon-event.svg';
import iconMessage from './assets/images/icon-message.svg';
import iconLine from './assets/images/icon-line.svg';
import testimonialImage from './assets/images/testimonial.svg';
import mockupDashboard from './assets/images/mockup-dashboard.svg';
import mockupEvent from './assets/images/mockup-event.svg';
import object1 from './assets/images/object-1.svg';
import object2 from './assets/images/object-2.svg';
import object3 from './assets/images/object-3.svg';
import object4 from './assets/images/object-4.svg';
import object5 from './assets/images/object-5.svg';
import object6 from './assets/images/object-6.svg';

const DesktopCouponMainPage = () => {

      const onPricingPlanTextClick = useCallback(() => {
            console.log('Pricing plan clicked');
      }, []);

      return (
            <div className={styles.desktopCouponMainPage}>
                  <div className={styles.logoHeaderParent}>
                        <img className={styles.logoHeaderIcon} alt="Fello Logo" src={logoImage} />
                        <div className={styles.pricingPlanParent}>
                              <div className={styles.pricingPlan} onClick={onPricingPlanTextClick}>Pricing Plan</div>
                              <div className={styles.div}>ติดต่อเรา</div>
                              <div className={styles.button}>
                                    <div className={styles.text}>เริ่มใช้งานฟรี 30 วัน</div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.content01}>
                        <div className={styles.contentLeft}>
                              <div className={styles.gettingStartedWithParent}>
                                    <div className={styles.gettingStartedWithContainer}>
                                          <p className={styles.p}>ระบบเดียวที่ทำให้กลุ่มของคุณ</p>
                                          <p className={styles.p}>จัดการง่าย และเติบโตได้จริง</p>
                                    </div>
                                    <div className={styles.withLotsOf}>Fello ช่วยสมาคม ชมรม และเครือข่ายทุกประเภท จัดการสมาชิก กิจกรรม และข้อมูลอย่างมืออาชีพ ผ่าน LINE ที่ทุกคนคุ้นเคย พร้อมสร้างความสัมพันธ์ที่ส่งต่อได้ เพื่อการเติบโตของกลุ่มคุณ</div>
                              </div>
                              <div className={styles.button3}>
                                    <div className={styles.text}>เริ่มใช้งานฟรี 30 วัน</div>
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
                              <div className={styles.manageYourProjects}>บริหารจัดการชุมชนของคุณได้ง่ายดาย</div>
                              <div className={styles.withLotsOfContainer}>
                                    <p className={styles.p}>Fello คือแพลตฟอร์มที่ช่วยให้การจัดการสมาชิกและกิจกรรมเป็นเรื่องง่าย ไม่ว่าคุณจะเป็นสมาคม ชมรม หรือเครือข่ายศิษย์เก่า ทุกอย่างถูกเก็บและเชื่อมโยงในที่เดียว</p>
                                    <p className={styles.p}>คุณสามารถสร้างกิจกรรม รับสมัครสมาชิก และติดตามข้อมูลการมีส่วนร่วมได้ทันที ผ่าน LINE ที่ทุกคนใช้งานอยู่แล้ว</p>
                                    <p className={styles.p}>ข้อมูลปลอดภัย ใช้งานต่อได้แม้มีการเปลี่ยนทีมงาน ทำให้การทำงานราบรื่นและต่อเนื่อง</p>
                              </div>
                        </div>
                        <div className={styles.frameParent}>
                              <div className={styles.frameGroup}>
                                    <div className={styles.frameContainer}>
                                          <div className={styles.wrapper}>
                                                <b className={styles.b}>1</b>
                                          </div>
                                          <div className={styles.createAProjectParent}>
                                                <div className={styles.createAProject}>เก็บและจัดการข้อมูลสมาชิกครบทุกมิติ</div>
                                                <div className={styles.withLotsOf2}>เห็นภาพรวมการเคลื่อนไหวของสมาชิกและกิจกรรมได้ในที่เดียว</div>
                                          </div>
                                    </div>
                                    <div className={styles.frameDiv}>
                                          <div className={styles.wrapper}>
                                                <b className={styles.b}>2</b>
                                          </div>
                                          <div className={styles.createAProjectParent}>
                                                <div className={styles.createAProject}>จัดกิจกรรมและบริหารการเงินได้ง่ายดาย</div>
                                                <div className={styles.withLotsOf3}>สมัคร ลงทะเบียน และชำระเงินได้ครบผ่าน LINE</div>
                                          </div>
                                    </div>
                                    <div className={styles.frameContainer}>
                                          <div className={styles.wrapper}>
                                                <b className={styles.b}>3</b>
                                          </div>
                                          <div className={styles.createAProjectParent}>
                                                <div className={styles.createAProject}>ส่งต่อการทำงานอย่างปลอดภัยและเป็นระบบ</div>
                                                <div className={styles.withLotsOf3}>ข้อมูลถูกเก็บรักษา ไม่สูญหาย และนำไปใช้ต่อได้ทันที</div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.mockupSection2}>
                                    <img className={styles.icon} alt="Dashboard View" src={mockupDashboard} />
                                    <img className={styles.icon2} alt="Members View" src={iconMembers} />
                                    <img className={styles.eventIcon} alt="Events View" src={mockupEvent} />
                              </div>
                        </div>
                  </div>
                  <div className={styles.facts}>
                        <div className={styles.copy6Parent}>
                              <div className={styles.copy6}>
                                    <b className={styles.b4}>10,000+</b>
                                    <div className={styles.satisfactionRateFrContainer}>
                                          <p className={styles.p}>มากกว่า 10,000</p>
                                          <p className={styles.p}>ผู้ใช้งานในระบบ</p>
                                    </div>
                              </div>
                              <div className={styles.copy6}>
                                    <b className={styles.b4}>99%</b>
                                    <div className={styles.satisfactionRateFrContainer}>
                                          <p className={styles.p}>99% uptime</p>
                                          <p className={styles.p}>เข้าถึงข้อมูลออนไลน์ได้ตลอดเวลา</p>
                                    </div>
                              </div>
                              <div className={styles.parent}>
                                    <b className={styles.b4}>4.9</b>
                                    <div className={styles.averageCustomerRatContainer}>
                                          <p className={styles.p}>4.9/5 คะแนนความพอใจจากผู้ใช้งาน</p>
                                    </div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.desktopCouponMainPageInner}>
                        <div className={styles.manageYourProjectsGroup}>
                              <div className={styles.manageYourProjects2}>ทุกสิ่งที่กลุ่มของคุณต้องการ รวมไว้ในที่เดียว</div>
                              <div className={styles.frameParent3}>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Member Management" src={iconMembers} />
                                          <div className={styles.marketingParent}>
                                                <div className={styles.marketing}>จัดการสมาชิกและข้อมูล</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>ดูแลสมาชิกได้ครบวงจร ตั้งแต่การสมัครใหม่ การเก็บข้อมูล ไปจนถึงการติดตามการมีส่วนร่วม</p>
                                                      <p className={styles.p}>ไม่ว่ากลุ่มเล็กหรือใหญ่ก็เห็นภาพรวมชัดเจนในแดชบอร์ดเดียว</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Event Management" src={iconEvent} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>การจัดกิจกรรม</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>สร้างและบริหารงานกิจกรรมได้ครบขั้นตอน ตั้งแต่เปิดรับสมัคร ลงทะเบียน ชำระเงิน จนถึงเช็กชื่อเข้าร่วม</p>
                                                      <p className={styles.p}>ทุกอย่างทำได้ผ่าน LINE ที่สมาชิกคุ้นเคย</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Messaging System" src={iconMessage} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>ระบบแจ้งข่าวสาร</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>สื่อสารกับสมาชิกได้ตรงกลุ่มและเป็นระบบ</p>
                                                      <p className={styles.p}>ไม่ว่าจะเป็นข่าวกิจกรรม ประกาศสำคัญ หรือข้อความส่วนตัวถึงกลุ่มย่อย ก็จัดการได้ง่ายในไม่กี่คลิก</p>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.frameParent3}>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Shop" src={iconMembers} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>ร้านค้าเบา ๆ</div>
                                                <div className={styles.jobs4}>
                                                      <p className={styles.p}>เปิดมุมขายของที่ระลึกหรือสินค้าเล็ก ๆ ของกลุ่มได้ทันที</p>
                                                      <p className={styles.p}>สมาชิกสามารถเลือกซื้อและชำระเงินได้สะดวกโดยไม่ต้องสร้างระบบอีคอมเมิร์ซใหญ่โต</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Donation" src={iconEvent} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>บริจาค และ CSR</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>สร้างช่องทางรับบริจาคและโครงการเพื่อสังคมได้อย่างโปร่งใส</p>
                                                      <p className={styles.p}>ระบบบันทึกและตรวจสอบการบริจาค พร้อมช่วยสร้างความเชื่อมั่นให้สมาชิกทุกคน</p>
                                                </div>
                                          </div>
                                    </div>
                                    <div className={styles.memberManagementParent}>
                                          <img className={styles.memberManagementIcon} alt="Directory" src={iconMessage} />
                                          <div className={styles.marketingGroup}>
                                                <div className={styles.marketing}>Directory ภายในกลุ่ม</div>
                                                <div className={styles.jobs}>
                                                      <p className={styles.p}>รวมข้อมูลสมาชิกตามอาชีพ ความเชี่ยวชาญ หรือความสนใจ</p>
                                                      <p className={styles.p}>ช่วยให้คนในกลุ่มสามารถค้นหา เชื่อมโยง และต่อยอดโอกาสใหม่ ๆ ได้ง่ายขึ้น</p>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.manageYourProjectsContainer}>
                        <div className={styles.manageYourProjects3}>Testimonial</div>
                        <div className={styles.frameParent5}>
                              <div className={styles.frameWrapper}>
                                    <div className={styles.menThaiOnlyOneParent}>
                                          <img className={styles.menThaiOnlyOne} alt="Testimonial" src={testimonialImage} />
                                          <div className={styles.myNewSite}>"Fello ช่วยให้การจัด reunion ง่ายขึ้นมาก ใช้ LINE ได้เลย ทีมงานใหม่ก็ต่อได้ทันที"</div>
                                          <div className={styles.ianKleinWrapper}>
                                                <div className={styles.ianKlein}>สมาคมศิษย์เก่า A</div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.frameWrapper}>
                                    <div className={styles.menThaiOnlyOneParent}>
                                          <img className={styles.menThaiOnlyOne} alt="Testimonial" src={testimonialImage} />
                                          <div className={styles.myNewSite}>"จากที่เคยต้องใช้ Excel + Google Form ตอนนี้แค่ใช้ Fello ก็เห็นครบทุกอย่าง"</div>
                                          <div className={styles.ianKleinWrapper}>
                                                <div className={styles.ianKlein}>กลุ่มอาสา B</div>
                                          </div>
                                    </div>
                              </div>
                              <div className={styles.frameWrapper}>
                                    <div className={styles.menThaiOnlyOneParent}>
                                          <img className={styles.menThaiOnlyOne} alt="Testimonial" src={testimonialImage} />
                                          <div className={styles.myNewSite}>"เราใช้ข้อมูลการเข้าร่วมงานมาชวนคน active เป็น mentor ได้จริง"</div>
                                          <div className={styles.ianKleinWrapper}>
                                                <div className={styles.ianKlein}>สมาคมศิษย์เก่า C</div>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
                  <div className={styles.footer09}>
                        <div className={styles.top}>
                              <div className={styles.groupParent}>
                                    <img className={styles.frameChild} alt="Fello Logo" src={logoImage} />
                                    <b className={styles.simpleToolsStronger}>SIMPLE TOOLS STRONGER COMMUNITIES</b>
                              </div>
                              <div className={styles.iconLineParent}>
                                    <img className={styles.iconLine} alt="LINE" src={iconLine} />
                                    <img className={styles.iconYoutube} alt="YouTube" src={iconLine} />
                                    <img className={styles.iconYoutube} alt="Facebook" src={iconLine} />
                                    <img className={styles.iconYoutube} alt="Twitter" src={iconLine} />
                              </div>
                        </div>
                        <div className={styles.footer09Child} />
                        <div className={styles.bottom}>
                              <div className={styles.greelogix202xAllRightsR}>
                                    <div className={styles.greelogix202x}>fello @ 2025. All rights reserved.</div>
                              </div>
                              <div className={styles.menu} />
                        </div>
                  </div>
            </div>);
};

export default DesktopCouponMainPage;