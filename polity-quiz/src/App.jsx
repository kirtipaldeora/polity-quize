import React from "react";

const questions = [
  {
    id: 1,
    question: `Consider the following statements with respect to procedure for removal of judges under the Judges Inquiry Act, 1968:

1) The motion for removal of a Judge needs to be signed by at least 100 members in the Lok Sabha or 50 members in the Rajya Sabha.
2) The Speaker or Chairman, as the case may be, may admit or reject the motion.
3) The Committee for inquiry is to be jointly constituted by the Speaker and Chairman under all circumstances.
4) The Committee for inquiry shall consist of 5 members.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "Only three", "All the four"],
    answer: 1,
    explanation: "First two statements are correct. Statement 3 is incorrect because the committee is constituted jointly by Speaker and Chairman only if the motion is admitted on the same day in both Houses. Statement 4 is incorrect because the inquiry committee consists of 3 members: CJI or SC judge, Chief Justice of a High Court, and a distinguished jurist.",
    topic: "Judiciary"
  },
  {
    id: 2,
    question: `Consider the following statements under the Right to Education Act, 2009:

1) The provisions of the Act do not apply to Madrasas, Vedic Pathsalas and educational institutions primarily imparting religious instructions.
2) The authority for determining minimum qualification requirements for teachers under the Act is the National Council for Teacher Education established under the NCTE Act, 1993.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2,
    explanation: "Both statements are correct. Section 1(5) excludes Madrasas, Vedic Pathsalas and institutions primarily imparting religious instruction. NCTE is the authority designated for prescribing minimum teacher qualifications.",
    topic: "Education"
  },
  {
    id: 3,
    question: `In the Indian context, right to vote can be classified as:`,
    options: ["Natural right", "Fundamental right", "Constitutional right", "Statutory right"],
    answer: 3,
    explanation: "In Kuldip Nayar case, a 5-judge bench of the Supreme Court held that right to vote is a statutory right.",
    topic: "Elections"
  },
  {
    id: 4,
    question: `Consider the following statements:

Statement I – The Digital Personal Data Protection Act, 2023 is enacted to protect the privacy of digital data of individuals.
Statement II – The Supreme Court declared ‘Right to privacy’ as a fundamental right under Article 21 in Puttaswamy case.
Statement III – The Supreme Court in its judgement in Puttaswamy case had underscored the need for a legislative framework to safeguard personal data.

Which one of the following is correct with respect to above statements?`,
    options: ["Both Statements II and III are correct and both explain Statement I", "Both Statements II and III are correct but only one explains Statement I", "Only one of Statements II and III is correct and explains Statement I", "Neither Statement II nor Statement III is correct"],
    answer: 0,
    explanation: "Both Statements II and III explain Statement I. DPDP Act protects data privacy, and the Puttaswamy judgement both declared privacy as a fundamental right and emphasized a legislative framework for data protection.",
    topic: "Rights"
  },
  {
    id: 5,
    question: `Consider following statements relating to Digital Personal Data Protection Act related rules notified recently:

1) The Digital Protection Board shall consist of Chairman and four members.
2) Data fiduciaries have to obtain parental consent for use of data of children.
3) Data fiduciaries cannot transfer data out of the country under any circumstances.

How many of the above statements are correct?`,
    options: ["Only one", "Only two", "All three", "None of the above"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because data fiduciaries can transfer data outside India subject to regulations made by the Central Government.",
    topic: "Data Protection"
  },
  {
    id: 6,
    question: `Consider the following statements with respect to Labour Codes notified recently by the Central Government:

1) Factory is defined to have up to 20 workers for units with power and 40 workers for units without power.
2) Firms having up to 100 workers can close, retrench and layoff without any previous approval of the government.
3) All workers above 40 years should be provided free annual health check up.

Which of the above statements are correct?`,
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 2,
    explanation: "Statements 1 and 3 are correct. Statement 2 is incorrect because the threshold is now 300 workers, not 100 workers.",
    topic: "Labour"
  },
  {
    id: 7,
    question: `Right to mental health has been declared by the Supreme Court to be an integral part of:`,
    options: ["Article 19", "Article 21", "Article 14", "Article 32"],
    answer: 1,
    explanation: "The Supreme Court in Sukdeb Saha v State of Andhra Pradesh declared mental health as an integral part of right to life and liberty under Article 21.",
    topic: "Rights"
  },
  {
    id: 8,
    question: `Consider the following statements with respect to the opinion recently provided by the Supreme Court on a Presidential reference:

1) Governor enjoys discretion in choosing his/her action when a bill passed by State legislature is presented for assent, and is not bound by the aid and advice of the State Council of Ministers.
2) The courts can prescribe timelines for action by the Governor.
3) In case of glaring circumstances of prolonged and unexplained inaction, the court can issue a limited mandamus for the Governor to discharge his/her function on bills presented.

Which of the above statements is/are correct?`,
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 2,
    explanation: "Statements 1 and 3 are correct. Statement 2 is incorrect because the Court held that in absence of constitutionally prescribed timelines, judiciary cannot prescribe timelines for Governor or President.",
    topic: "Governor"
  },
  {
    id: 9,
    question: `Consider the following statements with respect to Surrogacy Regulation Rules, 2022:

1) A couple can have a child born through surrogacy but must have at least one gamete from the intending couple.
2) Single women, widow or divorcee, undergoing surrogacy may use donor gametes, both eggs and sperm, to avail surrogacy procedures.
3) An intending couple is eligible for surrogacy only if the woman is between 23 and 50 years of age and the man is between 26 and 55 years.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None of the above"],
    answer: 1,
    explanation: "Statements 1 and 3 are correct. Statement 2 is incorrect because single women must use self-eggs and donor sperm, not both donor eggs and donor sperm.",
    topic: "Social Issues"
  },
  {
    id: 10,
    question: `At present, ‘Tribal areas’ under the Sixth Schedule are present in the States of:

1) Assam
2) Meghalaya
3) Mizoram
4) Tripura
5) Nagaland

Select the correct answer using the codes given below:`,
    options: ["1, 2 and 3", "1, 3, 4 and 5", "1, 2, 3 and 4", "1, 2, 3, 4 and 5"],
    answer: 2,
    explanation: "Sixth Schedule covers Assam, Tripura, Meghalaya and Mizoram. Nagaland is not covered under the Sixth Schedule.",
    topic: "Schedules"
  },
  {
    id: 11,
    question: `Consider the following pairs of States that enjoy special status under the provisions of the Constitution:

1) 371A – Nagaland
2) 371C – Manipur
3) 371F – Sikkim
4) 371H – Meghalaya

How many of the pairs above is/are correctly matched?`,
    options: ["Only one", "Only two", "Only three", "All the four"],
    answer: 2,
    explanation: "First three pairs are correct. Article 371H relates to Arunachal Pradesh, not Meghalaya.",
    topic: "Special Provisions"
  },
  {
    id: 12,
    question: `The Supreme Court Collegium for recommending transfer of judges from one High Court to another consists of:`,
    options: ["Chief Justice of India and two senior most judges of the Supreme Court", "Chief Justice of India and four senior most judges of the Supreme Court", "It is recommended solely by the Chief Justice of India", "Transfer is ordered by the President without any recommendation from the collegium"],
    answer: 1,
    explanation: "For transfer of High Court judges, the collegium consists of CJI plus four senior-most judges of the Supreme Court.",
    topic: "Judiciary"
  },
  {
    id: 13,
    question: `Consider the following statements with respect to the National Security Act, 1980:

1) The NSA provides for preventive detention of persons under reasons provided in the Act.
2) Grounds of detention is to be communicated to the detainee ordinarily within 5 days and in exceptional circumstances within 15 days.
3) The maximum period of detention under the NSA is three years.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None of the above"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because maximum detention under NSA is 12 months.",
    topic: "Security Laws"
  },
  {
    id: 14,
    question: `Consider the following statements as regards electoral forms under the Registration of Electors Rules, 1960:

1) Form 6 – Application for new voters
2) Form 6A – Form for inclusion by an Overseas Elector
3) Form 7 – Objection for proposed inclusion / Deletion of name from existing roll
4) Form 8 – Form for shifting residence / correction of entries

How many of the above pairs is/are correct?`,
    options: ["Only one", "Only two", "Only three", "All the four"],
    answer: 3,
    explanation: "All four forms are correctly matched under Registration of Electors Rules, 1960.",
    topic: "Elections"
  },
  {
    id: 15,
    question: `Consider the following statements with respect to the powers of the Election Commission of India:

1) It can suspend or withdraw recognition to a National or State party for violation of Model Code of Conduct under Election Symbols Order, 1968.
2) It can deregister a political party under the Representation of the People Act, 1951.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0,
    explanation: "Statement 1 is correct under Paragraph 16A of the Symbols Order. Statement 2 is incorrect because ECI does not have explicit power to deregister political parties under RPA, 1951.",
    topic: "Election Commission"
  },
  {
    id: 16,
    question: `Consider the following statements with respect to election of the Vice President of India:

1) The nominated members of Rajya Sabha vote in the election of the Vice President unlike in Presidential election.
2) The election happens through the system of proportional representation by means of the single transferable vote.
3) Any challenge to the election of Vice-President can be made only in the Supreme Court.

Which of the above statements is/are correct?`,
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 3,
    explanation: "All three statements are correct as per the constitutional provisions dealing with election of Vice-President.",
    topic: "Executive"
  },
  {
    id: 17,
    question: `Which of the following legislative assemblies have nominated members in India?

1) Jammu & Kashmir
2) Puducherry
3) Sikkim

Choose the correct answer from codes given below:`,
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 1,
    explanation: "Jammu & Kashmir and Puducherry have nominated members. State Legislative Assemblies no longer have Anglo-Indian nominated members after the 104th Amendment.",
    topic: "Legislature"
  },
  {
    id: 18,
    question: `Consider the following statements with respect to Delimitation of constituencies in India:

1) The number of seats in Lok Sabha and State Legislative Assemblies at present is based on the population as per 1971 census.
2) The boundaries of various constituencies are based on the population as per 2001 census.
3) The reservation of seats for Scheduled Castes and Scheduled Tribes is based on the population as per 2011 census.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None of the above"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because reservation of SC/ST seats is based on 2001 census, not 2011 census, except special case like J&K UT.",
    topic: "Delimitation"
  },
  {
    id: 19,
    question: `Consider the following statements with respect to preparation and revision of electoral rolls under the Representation of the People Act, 1950:

1) The Act requires that a person completes 18 years of age as on qualifying date and is ordinarily resident in a constituency for inclusion in electoral roll of that constituency.
2) Qualifying date for inclusion in electoral roll shall be the 1st day of January, April, July and October of the year in which electoral rolls are prepared or revised.
3) Non-resident Indians do not have the right to be included in the electoral roll as they are not ordinarily resident in their constituencies.

Which of the above statements is/are correct?`,
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because NRIs can register in the constituency of their passport address, though they must travel to vote.",
    topic: "Elections"
  },
  {
    id: 20,
    question: `Consider the following statements with reference to the ensuing census in India in 2027:

1) The reference date for population enumeration as per the census is January 1, 2027.
2) Caste enumeration of all castes will be carried out in this census for the first time in independent India.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1,
    explanation: "Statement 1 is incorrect because reference date is March 1, 2027, with October 1, 2026 for certain hilly areas. Statement 2 is correct because caste enumeration of all castes is to be carried out for the first time in independent India.",
    topic: "Census"
  },
  {
    id: 21,
    question: `Consider the following statements with respect to expulsion of members from Houses of Parliament:

1) The Lok Sabha or Rajya Sabha may expel any of its member by passing a motion.
2) Expulsion of members is not provided in the Constitution but in the rules of procedure of the Houses of Parliament.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0,
    explanation: "Statement 1 is correct. Statement 2 is incorrect because expulsion is not explicitly mentioned in Constitution or rules; it is exercised through parliamentary privileges.",
    topic: "Parliament"
  },
  {
    id: 22,
    question: `Consider the following statements with respect to Medical Termination of Pregnancy Amendment Act, 2021:

1) Opinion of one registered medical practitioner is required for abortion up to 20 weeks and two practitioners for 20 to 24 weeks.
2) Opinion of a state-level medical board is required for abortions over 24 weeks in case of suspected foetal abnormalities.
3) The provisions of MTP Act are not applicable to unmarried women.

How many of the statements given above is/are correct?`,
    options: ["Only one", "Only two", "All three", "None"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because MTP provisions apply to unmarried women also.",
    topic: "Social Issues"
  },
  {
    id: 23,
    question: `Consider the following statements with respect to removal of Vice-President of India:

1) The resolution for removal of Vice-President can be initiated only in the Rajya Sabha.
2) The grounds for removal of Vice-President as mentioned in the Constitution is ‘Violation of the Constitution’.
3) The resolution for removal of Vice-President after being passed in Rajya Sabha needs to be also passed in Lok Sabha.

Which of the above statements is/are correct?`,
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 2,
    explanation: "Statements 1 and 3 are correct. Statement 2 is incorrect because Constitution does not mention grounds for removal of Vice-President; violation of Constitution is a ground for President's impeachment.",
    topic: "Executive"
  },
  {
    id: 24,
    question: `Consider the following statements with respect to in-house procedure for inquiry against a High Court Judge:

1) The Committee is set up by the Chief Justice of India as per provisions of the Judges Inquiry Act, 1968.
2) The in-house inquiry committee shall consist of 2 Chief Justices from other High Courts and 1 High Court Judge.
3) The CJI based on findings of the committee may inform the President and Prime Minister to initiate the process for removal of the Judge.

Which of the above statements is/are correct?`,
    options: ["1 and 2 only", "2 only", "2 and 3 only", "3 only"],
    answer: 2,
    explanation: "Statement 1 is incorrect because in-house inquiry is as per Supreme Court guidelines, not Judges Inquiry Act. Statements 2 and 3 are correct.",
    topic: "Judiciary"
  },
  {
    id: 25,
    question: `Consider the following statements with respect to the recently enacted Immigration and Foreigners Act, 2025:

1) Anyone entering India without a valid passport/visa or forged passport/visa will be punishable with jail term as per provisions of the Act.
2) Public institutions like hotels, universities, hospitals etc. are required to provide periodic information to the government about foreigners staying in them.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2,
    explanation: "Both statements are correct. The Act consolidates earlier laws on passports, registration of foreigners, foreigners law and carriers' liability.",
    topic: "Immigration"
  },
  {
    id: 26,
    question: `Consider the following:

1) National Anthem
2) National Flag
3) National Song

Which of the above three find mention in Part IVA of the Constitution?`,
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 1,
    explanation: "Article 51A(a) mentions National Flag and National Anthem. National Song is not currently mentioned in Part IVA.",
    topic: "Fundamental Duties"
  },
  {
    id: 27,
    question: `Early childhood care and education till the age of 6 years is provided under which part of the Constitution?`,
    options: ["Fundamental Rights", "Fundamental Duties", "Directive Principles of State Policy", "Seventh Schedule"],
    answer: 2,
    explanation: "Early childhood care and education till age 6 is provided under Article 45 in DPSP.",
    topic: "DPSP"
  },
  {
    id: 28,
    question: `Consider the following statements with respect to the newly enacted VB G-RAM-G Act, 2025:

1) The number of minimum work days guaranteed is 125.
2) The expenditure on the programme is shared between Centre and States in ratio 60:40.
3) If work is not provided within 15 days, unemployment allowance is payable.
4) Statutory pause in work allotment for 60 days in a year as specified by State governments.

How many of the above features is/are different from erstwhile MGNREGA, 2005?`,
    options: ["One only", "Two only", "Three only", "All four"],
    answer: 2,
    explanation: "Statements 1, 2 and 4 are different. Unemployment allowance if work is not provided within 15 days is same as MGNREGA.",
    topic: "Welfare"
  },
  {
    id: 29,
    question: `Which of the following have been identified as key domains for spending under the VB G-RAM-G Act?

1) Water security
2) Core rural infrastructure
3) Livelihood related infrastructure
4) Extreme weather mitigation works

Choose the correct answer using code given below:`,
    options: ["1 and 2 only", "1, 2 and 3 only", "1, 3 and 4 only", "1, 2, 3 and 4"],
    answer: 3,
    explanation: "All four areas are identified as key domain areas for spending under the Act.",
    topic: "Rural Development"
  },
  {
    id: 30,
    question: `Consider the following statements with respect to Chief Information Commissioner and Information Commissioners in Central Information Commission:

1) CIC and ICs are appointed by President on recommendation of committee consisting of PM, Leader of Opposition in Lok Sabha and a Union Cabinet Minister nominated by PM.
2) CIC and IC hold office for 3 years or until age 65, whichever is earlier.
3) They are not eligible for reappointment to their post.

How many of the above statements is/are correct?`,
    options: ["One only", "Two only", "All three", "None"],
    answer: 2,
    explanation: "All three statements are correct under RTI Act, 2005 and RTI Rules, 2019.",
    topic: "RTI"
  },
  {
    id: 31,
    question: `Consider the following statements with respect to address of a Governor to the State legislature:

1) The Governor may address the House or Houses of State legislature at any time.
2) The Governor shall address the House or Houses at commencement of first session after each general election and at commencement of first session each year.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2,
    explanation: "Both statements are correct. Article 175 gives power to address; Article 176 mandates address at specified occasions.",
    topic: "Governor"
  },
  {
    id: 32,
    question: `Consider the following statements with respect to Census operations:

1) Census is a Concurrent List subject in the Seventh Schedule.
2) Census is conducted under the Census Act, 1948, which authorises the Central Government to undertake census operations.
3) Census operations consist of House Listing phase followed by Population Enumeration phase.

How many of the above statements is/are correct?`,
    options: ["One only", "Two only", "All three", "None"],
    answer: 1,
    explanation: "Statements 2 and 3 are correct. Statement 1 is incorrect because Census is a Union List subject.",
    topic: "Census"
  },
  {
    id: 33,
    question: `Which article of Part III enables Parliament to restrict or abrogate fundamental rights of persons serving in armed forces to ensure proper discharge of duties and maintenance of discipline?`,
    options: ["Article 13", "Article 35", "Article 33", "Article 34"],
    answer: 2,
    explanation: "Article 33 empowers Parliament to restrict or abrogate fundamental rights of armed forces and similar services.",
    topic: "Fundamental Rights"
  },
  {
    id: 34,
    question: `Consider the following statements with respect to appointment of Chief Election Commissioner and Election Commissioners:

1) CEC and EC will be appointed on recommendation of committee consisting of PM, CJI and Leader of Opposition in Lok Sabha.
2) Salaries, allowances and terms of service of CEC and ECs would be equivalent to Supreme Court Judge.
3) CEC and ECs shall be appointed from persons holding or having held post equivalent to Secretary to Government of India.
4) CEC and ECs enjoy immunity from civil or criminal proceeding for acts or decisions taken in discharge of duties.

How many of the statements given above is/are correct?`,
    options: ["Only one", "Only two", "Only three", "All four"],
    answer: 2,
    explanation: "Statement 1 is incorrect because committee consists of PM, Leader of Opposition and a Union Cabinet Minister nominated by PM. Statements 2, 3 and 4 are correct.",
    topic: "Election Commission"
  },
  {
    id: 35,
    question: `Which committee/commission was constituted for identifying criteria for 'creamy layer' with respect to Other Backward Classes?`,
    options: ["Swaran Singh Committee", "Ram Nandan Prasad Committee", "J S Verma Committee", "Ranganath Misra Committee"],
    answer: 1,
    explanation: "Ram Nandan Prasad Committee was formed after Indra Sawhney judgement to provide guidelines for exclusion of creamy layer among OBCs.",
    topic: "Reservation"
  },
  {
    id: 36,
    question: `Consider the following statements about Special Category Status given to certain states in the Indian Constitution:

Statement I: Indian federalism is in the nature of asymmetrical federalism.
Statement II: In India, some states have more autonomy than others.

Which one of the following is correct in respect of the above statements?`,
    options: ["Both Statement I and II are correct and II explains I", "Both Statement I and II are correct but II does not explain I", "Statement I is correct but II is incorrect", "Statement I is incorrect but II is correct"],
    answer: 0,
    explanation: "Both statements are correct and Statement II explains Statement I because asymmetrical federalism means different states may possess different degrees of autonomy.",
    topic: "Federalism"
  },
  {
    id: 37,
    question: `Consider the following statements about Sixth Schedule of the Indian Constitution:

1) Its provisions apply to tribal areas in Assam, Meghalaya, Tripura and Mizoram.
2) It provides for creation of Tribes Advisory Councils in certain States.
3) Autonomous districts are created in the States based on this schedule.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None of the above"],
    answer: 1,
    explanation: "Statements 1 and 3 are correct. Statement 2 is incorrect because Tribes Advisory Councils are under Fifth Schedule.",
    topic: "Schedules"
  },
  {
    id: 38,
    question: `The Supreme Court has recently held that menstrual hygiene is part of fundamental right under which Article?`,
    options: ["Article 14", "Article 15", "Article 16", "Article 21"],
    answer: 3,
    explanation: "The Supreme Court held that menstrual hygiene is part of right to life and liberty under Article 21.",
    topic: "Rights"
  },
  {
    id: 39,
    question: `Consider the following statements with respect to Civil Defence Act, 1968 invoked at the time of Operation Sindoor:

1) It empowers the Central Government to make rules for civil defence during hostile attack or disaster management.
2) It empowers State Government to constitute Civil Defence Corps.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "1 and 2 only", "Neither 1 nor 2"],
    answer: 2,
    explanation: "Both statements are correct. The Act gives Centre rule-making powers and allows States to constitute Civil Defence Corps.",
    topic: "Security"
  },
  {
    id: 40,
    question: `What is the maximum period for which a Member of Parliament may be suspended from the Lok Sabha or Rajya Sabha?`,
    options: ["The remainder of the session in which they are suspended", "The remainder of the year in which they are suspended", "Maximum of five days", "It is decided by the Presiding Officer of the House"],
    answer: 0,
    explanation: "A member may be suspended for a period not exceeding the remainder of the session. Lok Sabha also has Rule 374A for automatic suspension for five sittings or remainder of session, whichever is less.",
    topic: "Parliament"
  },
  {
    id: 41,
    question: `Consider the following statements with respect to inclusion/exclusion of communities in Scheduled Castes and Scheduled Tribes order:

1) The President may include or exclude any community in/from the list of SCs or STs.
2) To be included in ST list, the person should be professing Hinduism, Sikhism or Buddhism.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 3,
    explanation: "Both are incorrect. Parliament by law can include/exclude communities. Religion restriction applies to SCs, not STs.",
    topic: "Reservation"
  },
  {
    id: 42,
    question: `In the Indian context, what does the word ‘Socialist’ in the Preamble indicate?`,
    options: ["State ownership of resources", "Mixed economy of Public and Private enterprises", "Welfare State", "None of the above"],
    answer: 2,
    explanation: "The Supreme Court reiterated that Socialist in Indian context refers to a welfare state.",
    topic: "Preamble"
  },
  {
    id: 43,
    question: `Consider the following statements with respect to election of Speaker in Lok Sabha:

1) Date for election of Speaker is fixed by President.
2) Election of Speaker is presided over by Pro-tem Speaker.
3) All Speakers in independent India have been elected unanimously.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None of the above"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because elections for Speaker have occurred.",
    topic: "Parliament"
  },
  {
    id: 44,
    question: `Consider the following statements with respect to imposition of President’s Rule in a State:

1) It should be approved by both Houses of Parliament within 2 months by simple majority.
2) It cannot extend beyond 1 year unless National Emergency is in force in whole or part of the State.
3) President's Rule cannot extend beyond 3 years in total.

How many of the above statements is/are correct?`,
    options: ["One only", "Two only", "All three", "None"],
    answer: 2,
    explanation: "All three statements are correct under Article 356.",
    topic: "Emergency"
  },
  {
    id: 45,
    question: `Consider the following statements with respect to appointment of Judges for a High Court:

1) Chief Justice of a High Court may with previous consent of President appoint retired judges as ad hoc judges to a High Court.
2) President may appoint duly qualified persons as additional judges of a High Court for period not exceeding 2 years.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2,
    explanation: "Both statements are correct as per Articles 224 and 224A.",
    topic: "Judiciary"
  },
  {
    id: 46,
    question: `Which of the following has been added as a new criterion with respect to distribution of tax revenues amongst States by the 16th Finance Commission?`,
    options: ["Tax effort", "Demographic performance", "State’s contribution to GDP", "Fiscal discipline"],
    answer: 2,
    explanation: "State’s contribution to GDP has been added as a new criterion with weightage of 10%.",
    topic: "Finance Commission"
  },
  {
    id: 47,
    question: `Consider the following grants:

1) Grants for urban and rural local bodies
2) Disaster management grant
3) Revenue deficit grants
4) Sector-specific grants
5) State-specific grants

How many of the above grants have been recommended by 16th Finance Commission?`,
    options: ["Two only", "Three only", "Four only", "All five"],
    answer: 0,
    explanation: "Only grants for local bodies and disaster management were recommended. Revenue deficit, sector-specific and state-specific grants were discontinued.",
    topic: "Finance Commission"
  },
  {
    id: 48,
    question: `Consider the following statements with respect to resolution for removal of Speaker of Lok Sabha:

1) The resolution requires notice of at least 14 days.
2) The resolution should be supported by at least one-tenth of members of Lok Sabha for admission.
3) The Speaker cannot vote in such a resolution as a member.

Which of the above statements is/are correct?`,
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 0,
    explanation: "Only statement 1 is correct. Statement 2 is incorrect because 50 members are needed. Statement 3 is incorrect because Speaker can vote as a member but cannot preside.",
    topic: "Parliament"
  },
  {
    id: 49,
    question: `Which of the following States’ names have been changed through an Act of Parliament after commencement of the Constitution of India?

1) Uttar Pradesh
2) Uttarakhand
3) Tamil Nadu
4) Odisha

Choose the correct answer using code given below:`,
    options: ["1 and 2 only", "2 and 3 only", "2, 3 and 4 only", "1, 2, 3 and 4"],
    answer: 2,
    explanation: "Uttarakhand, Tamil Nadu and Odisha were changed through Acts after commencement of Constitution. United Provinces became Uttar Pradesh before commencement.",
    topic: "States"
  },
  {
    id: 50,
    question: `Consider the following statements with respect to University Grants Commission:

1) It is a statutory body set up under UGC Act, 1956.
2) Deemed university status is provided under UGC Act by Department of Higher Education based on advice of UGC.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2,
    explanation: "Both statements are correct under UGC Act, 1956.",
    topic: "Education"
  },
  {
    id: 51,
    question: `Consider the following statements with respect to removal of Election Commissioners:

1) Chief Election Commissioner shall be removed in like manner and on like grounds as Judge of Supreme Court.
2) Election Commissioners shall be removed on recommendation of Council of Ministers.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0,
    explanation: "Statement 1 is correct. Statement 2 is incorrect because Election Commissioners are removed on recommendation of CEC, not Council of Ministers.",
    topic: "Election Commission"
  },
  {
    id: 52,
    question: `Production, supply and distribution of which of the following items can be controlled by Central Government under Essential Commodities Act, 1955?

1) Foodstuff including edible oil
2) Fertilizers
3) Drugs
4) Petroleum and petroleum products
5) Hank Yarn
6) Raw Jute

Choose the correct answer using code given below:`,
    options: ["1, 2, 3 and 4 only", "1, 2, 3, 4 and 5 only", "1, 2, 3, 4 and 6 only", "1, 2, 3, 4, 5 and 6"],
    answer: 3,
    explanation: "All listed items can be regulated under Essential Commodities Act, 1955.",
    topic: "Economy"
  },
  {
    id: 53,
    question: `As per recent amendment to Transgender Persons (Protection of Rights) Act, 2019, who among the following are included in definition of transgender person?

1) Kinner, Hijra, Aravani, Jogta or Eunuch
2) Person whose gender does not match gender assigned at birth
3) Transman or Transwoman
4) Person forced to assume transgender identity

Choose the correct answer using code given below:`,
    options: ["1 and 2 only", "1, 2 and 3 only", "1 and 4 only", "1, 2, 3 and 4"],
    answer: 2,
    explanation: "Amendment added eunuch and person forced to assume transgender identity and removed some earlier categories. Hence 1 and 4 only.",
    topic: "Social Justice"
  },
  {
    id: 54,
    question: `Right to die with dignity has been declared by the Supreme Court as integral part of:`,
    options: ["Article 14", "Article 19", "Article 21", "Article 25"],
    answer: 2,
    explanation: "Right to die with dignity is part of Article 21. The PDF option key appears inconsistent, but the explanation itself states Article 21.",
    topic: "Rights"
  },
  {
    id: 55,
    question: `Consider the following statements with respect to maternity benefit under Maternity Benefit Act and Code on Social Security:

1) Maximum period of maternity benefit for woman is 26 weeks for up to two children.
2) Maximum period for woman with two or more surviving children shall be 12 weeks.
3) Maternity benefit shall not be available for adopting mothers or commissioning mothers engaging surrogate mother.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because adopting and commissioning mothers are also eligible for maternity leave.",
    topic: "Labour"
  },
  {
    id: 56,
    question: `Consider the following statements with respect to Rajya Sabha elections:

1) Elections to Rajya Sabha happen through open ballot system.
2) The elector is required to show his ballot paper to Returning Officer before casting vote.
3) Anti-defection law under Tenth Schedule is applicable for vote in Rajya Sabha elections.

How many of the statements given above is/are correct?`,
    options: ["Only one", "Only two", "All three", "None"],
    answer: 0,
    explanation: "Only statement 1 is correct. MLAs show ballot to authorised party agent, not Returning Officer. Tenth Schedule does not apply because vote is not inside assembly.",
    topic: "Parliament"
  },
  {
    id: 57,
    question: `Consider the following statements with respect to Digital Personal Data Protection Act, 2023:

1) Data Principal refers to the person to whom data relates.
2) Data Protection Board shall be constituted to protect interest of Data fiduciaries.
3) Appeals against orders of Data Protection Board shall lie with Telecom Disputes Settlement and Appellate Tribunal.

How many of the statements given above is/are correct?`,
    options: ["Only one", "Only two", "All three", "None"],
    answer: 1,
    explanation: "Statements 1 and 3 are correct. Statement 2 is incorrect because Data Protection Board protects interests of Data Principals, not fiduciaries.",
    topic: "Data Protection"
  },
  {
    id: 58,
    question: `Consider the following statements with regard to No-confidence Motion:

1) It can be moved against an individual Minister or group of Ministers.
2) No-confidence motion is not mentioned in Constitution but in rules of Lok Sabha.
3) If NCM is defeated in Lok Sabha, a fresh NCM cannot be introduced again within six months.

How many of the statements given above is/are correct?`,
    options: ["Only one statement is correct", "Only two statements are correct", "All three statements are correct", "None of the above statements are correct"],
    answer: 0,
    explanation: "Only statement 2 is correct. NCM is against entire Council of Ministers and there is no six-month bar after defeat.",
    topic: "Parliament"
  },
  {
    id: 59,
    question: `Consider the following statements with respect to nomination papers submitted by candidates and polling for election to Lok Sabha:

1) Candidates have to take oath/affirmation before Returning Officer to bear true faith and allegiance to Constitution as per Third Schedule.
2) Candidature by recognised party needs one proposer and unrecognised party needs ten proposers from constituency.
3) Form 17C contains details of votes polled in polling station and is handed to polling agents on counting day.

How many of the above statements is/are correct?`,
    options: ["Only one", "Only two", "All three", "None"],
    answer: 1,
    explanation: "Statements 1 and 2 are correct. Statement 3 is incorrect because Form 17C is handed over at conclusion of voting on polling day.",
    topic: "Elections"
  },
  {
    id: 60,
    question: `Consider the following statements with respect to duration of Lok Sabha:

1) A new Lok Sabha is constituted on date appointed for its first meeting.
2) Maximum duration is five years from date appointed for first meeting, after which it is automatically dissolved.
3) President may dissolve Lok Sabha based on advice of Council of Ministers.

How many of the statements given above is/are correct?`,
    options: ["Only one", "Only two", "All three", "None"],
    answer: 1,
    explanation: "Statements 2 and 3 are correct. Statement 1 is incorrect because new Lok Sabha is constituted when list of elected members is notified by Election Commission.",
    topic: "Parliament"
  },
  {
    id: 61,
    question: `Disputed territory between India and a neighbouring country can be settled:`,
    options: ["By an agreement between Government of India and foreign country concerned", "By holding a plebiscite in areas concerned", "By an amendment to the Constitution", "By an Act of Parliament"],
    answer: 0,
    explanation: "As per Maganbhai case, settlement of disputed territory can be carried out through executive powers. Ceding territory requires constitutional amendment, but disputed settlement may be by agreement.",
    topic: "Territory"
  },
  {
    id: 62,
    question: `Consider the following statements with respect to Citizenship Amendment Act, 2019:

1) It provides accelerated citizenship to Hindus, Christians, Sikhs, Jains, Buddhists and Parsis from Bangladesh, Pakistan and Afghanistan.
2) The cut-off date for entry into India under CAA and rules notified is December 31, 2019.

Which of the above statements is/are correct?`,
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0,
    explanation: "Statement 1 is correct. Statement 2 is incorrect because cut-off date is December 31, 2014.",
    topic: "Citizenship"
  }
];

function validateQuestions(questionList) {
  return questionList.every((q) => {
    const hasValidId = Number.isInteger(q.id);
    const hasQuestion = typeof q.question === "string" && q.question.trim().length > 0;
    const hasOptions = Array.isArray(q.options) && q.options.length >= 2;
    const hasValidAnswer = Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length;
    const hasExplanation = typeof q.explanation === "string" && q.explanation.trim().length > 0;
    const hasTopic = typeof q.topic === "string" && q.topic.trim().length > 0;
    return hasValidId && hasQuestion && hasOptions && hasValidAnswer && hasExplanation && hasTopic;
  });
}

function getCorrectQuestions(questionList, answers, submittedQuestions) {
  return questionList.filter((q) => submittedQuestions[q.id] && answers[q.id] === q.answer);
}

function getWrongQuestions(questionList, answers, submittedQuestions) {
  return questionList.filter((q) => submittedQuestions[q.id] && answers[q.id] !== q.answer);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function getQuestionStatus(question, answers, submittedQuestions) {
  if (!submittedQuestions[question.id]) return "unattempted";
  return answers[question.id] === question.answer ? "correct" : "wrong";
}

console.assert(validateQuestions(questions), "Question data test failed: check ids, options, answers, explanations, and topics.");
console.assert(questions.length >= 5, "Question count test failed: expected minimum starter questions.");
console.assert(questions[0].answer === 1, "Answer key test failed for question 1.");
console.assert(getCorrectQuestions(questions, { 1: 1, 2: 1 }, { 1: true, 2: true }).length === 1, "Scoring test failed: expected one correct answer.");
console.assert(getWrongQuestions(questions, { 1: 1, 2: 1 }, { 1: true, 2: true }).length === 1, "Wrong-answer test failed: expected one wrong answer.");
console.assert(getWrongQuestions(questions, {}, {}).length === 0, "Unsubmitted questions should not count as wrong.");
console.assert(formatTime(65) === "1:05", "Timer formatting test failed.");
console.assert(getQuestionStatus(questions[0], { 1: 1 }, { 1: true }) === "correct", "Question status test failed for correct answer.");
console.assert(getQuestionStatus(questions[0], { 1: 0 }, { 1: true }) === "wrong", "Question status test failed for wrong answer.");
console.assert(getQuestionStatus(questions[0], {}, {}) === "unattempted", "Question status test failed for unattempted answer.");

export default function App() {
  const [answers, setAnswers] = React.useState({});
  const [currentQuestionId, setCurrentQuestionId] = React.useState(questions[0]?.id || null);
  const [submittedQuestions, setSubmittedQuestions] = React.useState({});
  const [activeTab, setActiveTab] = React.useState("all");
  const [showExplanation, setShowExplanation] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedTopic, setSelectedTopic] = React.useState("All");
  const [reviewMode, setReviewMode] = React.useState(false);
  const [timer, setTimer] = React.useState(0);
  const [bookmarked, setBookmarked] = React.useState({});
  const [customQuestions, setCustomQuestions] = React.useState([]);
  const [showAddQuestion, setShowAddQuestion] = React.useState(false);
  const [subjects, setSubjects] = React.useState(["Polity"]);
  const [selectedSubject, setSelectedSubject] = React.useState("All");
  const [newSubject, setNewSubject] = React.useState("");

  const [newQuestion, setNewQuestion] = React.useState({
    question: "",
    options: ["", "", "", ""],
    answer: 0,
    explanation: "",
    topic: "Custom",
    subject: "Polity"
  });

  React.useEffect(() => {
    const interval = setInterval(() => setTimer((prev) => prev + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const baseQuestions = questions.map((q) => ({ ...q, subject: "Polity" }));

  const allQuestions = [...baseQuestions, ...customQuestions];

  const topics = React.useMemo(() => ["All", ...Array.from(new Set(allQuestions.map((q) => q.topic))).sort()], [customQuestions]);

  const correctQuestions = getCorrectQuestions(allQuestions, answers, submittedQuestions);
  const wrongQuestions = getWrongQuestions(allQuestions, answers, submittedQuestions);
  const bookmarkedQuestions = allQuestions.filter((q) => bookmarked[q.id]);
  const attemptedCount = Object.keys(submittedQuestions).length;
  const score = correctQuestions.length;

  const searchedQuestions = allQuestions.filter((q) => {
    const text = `${q.question} ${q.topic} ${q.options.join(" ")}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm.trim().toLowerCase());
    const matchesTopic = selectedTopic === "All" || q.topic === selectedTopic;
    const matchesSubject = selectedSubject === "All" || q.subject === selectedSubject;
    return matchesSearch && matchesTopic && matchesSubject;
  });

  const visibleQuestions = React.useMemo(() => {
    if (activeTab === "correct") return correctQuestions;
    if (activeTab === "wrong") return wrongQuestions;
    if (activeTab === "bookmarked") return bookmarkedQuestions;
    if (reviewMode) return wrongQuestions;
    return searchedQuestions;
  }, [activeTab, correctQuestions, wrongQuestions, bookmarkedQuestions, reviewMode, searchedQuestions]);

  React.useEffect(() => {
    if (visibleQuestions.length === 0) return;
    const currentStillVisible = visibleQuestions.some((q) => q.id === currentQuestionId);
    if (!currentStillVisible) setCurrentQuestionId(visibleQuestions[0].id);
  }, [visibleQuestions, currentQuestionId]);

  const currentQuestion = visibleQuestions.find((q) => q.id === currentQuestionId) || visibleQuestions[0] || null;
  const currentIndexInVisible = currentQuestion ? visibleQuestions.findIndex((q) => q.id === currentQuestion.id) : -1;
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isCurrentSubmitted = currentQuestion ? Boolean(submittedQuestions[currentQuestion.id]) : false;

  const handleSelect = (questionId, optionIndex) => {
    if (submittedQuestions[questionId]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const submitCurrent = () => {
    if (!currentQuestion || selectedAnswer === undefined) return;
    setSubmittedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const goToVisibleIndex = (index) => {
    if (index >= 0 && index < visibleQuestions.length) {
      setCurrentQuestionId(visibleQuestions[index].id);
    }
  };

  const goToQuestionId = (id) => setCurrentQuestionId(id);
  const goToNext = () => goToVisibleIndex(currentIndexInVisible + 1);
  const goToPrevious = () => goToVisibleIndex(currentIndexInVisible - 1);

  const jumpToFirstTabQuestion = (tabName) => {
    setActiveTab(tabName);
    setReviewMode(false);
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmittedQuestions({});
    setCurrentQuestionId(questions[0]?.id || null);
    setActiveTab("all");
    setReviewMode(false);
    setTimer(0);
  };

  const toggleBookmark = (id) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const appShell = darkMode ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900";
  const panel = darkMode ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200";
  const softPanel = darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200";
  const headingText = darkMode ? "text-white" : "text-slate-800";
  const mutedText = darkMode ? "text-slate-300" : "text-slate-500";

  return (
    <div className={`${appShell} min-h-screen p-4 md:p-6`}>
      <div className={`max-w-6xl mx-auto rounded-3xl shadow-2xl p-5 md:p-8 border ${panel}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className={`text-3xl md:text-4xl font-bold ${headingText}`}>UPSC Polity MCQ App</h1>
            <p className={`${mutedText} mt-2`}>One-by-one practice • Full statement questions • Correct/Wrong revision • Explanations</p>
          </div>

          <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 border rounded-2xl p-4 min-w-[280px] ${softPanel}`}>
            <div>
              <p className={`text-xs font-semibold ${mutedText}`}>Score</p>
              <p className="text-2xl font-bold text-green-500">{score}</p>
            </div>
            <div>
              <p className={`text-xs font-semibold ${mutedText}`}>Wrong</p>
              <p className="text-2xl font-bold text-red-500">{wrongQuestions.length}</p>
            </div>
            <div>
              <p className={`text-xs font-semibold ${mutedText}`}>Done</p>
              <p className="text-2xl font-bold text-blue-500">{attemptedCount}/{questions.length}</p>
            </div>
            <div>
              <p className={`text-xs font-semibold ${mutedText}`}>Timer</p>
              <p className="text-xl font-bold text-purple-500">{formatTime(timer)}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            placeholder="Search questions, options, topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-3 rounded-2xl border text-slate-900"
          />

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-3 rounded-2xl border text-slate-900"
          >
            <option value="All">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>

          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="px-4 py-3 rounded-2xl border text-slate-900"
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>

          <button onClick={() => setDarkMode((prev) => !prev)} className="px-4 py-3 rounded-2xl bg-slate-800 text-white font-semibold">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <button
            onClick={() => {
              setReviewMode((prev) => !prev);
              setActiveTab("all");
            }}
            className={`px-4 py-3 rounded-2xl text-white font-semibold ${reviewMode ? "bg-red-600" : "bg-purple-600"}`}
          >
            {reviewMode ? "Exit Wrong Review" : "Practice Wrong Questions"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button onClick={() => jumpToFirstTabQuestion("all")} className={`px-5 py-3 rounded-2xl font-semibold transition-all ${activeTab === "all" && !reviewMode ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-800"}`}>All Questions ({searchedQuestions.length})</button>
          <button onClick={() => jumpToFirstTabQuestion("correct")} className={`px-5 py-3 rounded-2xl font-semibold transition-all ${activeTab === "correct" ? "bg-green-600 text-white" : "bg-slate-200 text-slate-800"}`}>Correct ({correctQuestions.length})</button>
          <button onClick={() => jumpToFirstTabQuestion("wrong")} className={`px-5 py-3 rounded-2xl font-semibold transition-all ${activeTab === "wrong" ? "bg-red-500 text-white" : "bg-slate-200 text-slate-800"}`}>Wrong ({wrongQuestions.length})</button>
          <button onClick={() => jumpToFirstTabQuestion("bookmarked")} className={`px-5 py-3 rounded-2xl font-semibold transition-all ${activeTab === "bookmarked" ? "bg-yellow-500 text-white" : "bg-slate-200 text-slate-800"}`}>Bookmarked ({bookmarkedQuestions.length})</button>
          <button onClick={() => setShowAddQuestion(!showAddQuestion)} className="px-5 py-3 rounded-2xl font-semibold bg-purple-600 text-white hover:bg-purple-700">
            {showAddQuestion ? "Close Add Question" : "Add Question"}
          </button>
          <button onClick={resetQuiz} className="px-5 py-3 rounded-2xl font-semibold bg-slate-800 text-white hover:bg-slate-900">Reset Quiz</button>
        </div>

        {showAddQuestion && (
          <div className={`border rounded-3xl p-5 mb-6 ${softPanel}`}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <h2 className={`text-2xl font-bold ${headingText}`}>Add New Question</h2>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add Subject"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="border rounded-2xl px-4 py-2 text-slate-900"
                />

                <button
                  onClick={() => {
                    if (!newSubject.trim()) return;
                    if (!subjects.includes(newSubject.trim())) {
                      setSubjects((prev) => [...prev, newSubject.trim()]);
                    }
                    setNewSubject("");
                  }}
                  className="px-4 py-2 rounded-2xl bg-blue-600 text-white font-semibold"
                >
                  Add Subject
                </button>
              </div>
            </div>

            <textarea
              placeholder="Enter question"
              value={newQuestion.question}
              onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
              className="w-full border rounded-2xl p-4 mb-4 text-slate-900"
              rows={5}
            />

            {newQuestion.options.map((option, index) => (
              <input
                key={index}
                type="text"
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                value={option}
                onChange={(e) => {
                  const updatedOptions = [...newQuestion.options];
                  updatedOptions[index] = e.target.value;
                  setNewQuestion({ ...newQuestion, options: updatedOptions });
                }}
                className="w-full border rounded-2xl p-3 mb-3 text-slate-900"
              />
            ))}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <select
                value={newQuestion.answer}
                onChange={(e) => setNewQuestion({ ...newQuestion, answer: Number(e.target.value) })}
                className="border rounded-2xl p-3 text-slate-900"
              >
                <option value={0}>Correct Answer: A</option>
                <option value={1}>Correct Answer: B</option>
                <option value={2}>Correct Answer: C</option>
                <option value={3}>Correct Answer: D</option>
              </select>

              <select
                value={newQuestion.subject}
                onChange={(e) => setNewQuestion({ ...newQuestion, subject: e.target.value })}
                className="border rounded-2xl p-3 text-slate-900"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Topic"
                value={newQuestion.topic}
                onChange={(e) => setNewQuestion({ ...newQuestion, topic: e.target.value })}
                className="border rounded-2xl p-3 text-slate-900"
              />
            </div>

            <textarea
              placeholder="Explanation"
              value={newQuestion.explanation}
              onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
              className="w-full border rounded-2xl p-4 mb-4 text-slate-900"
              rows={4}
            />

            <button
              onClick={() => {
                if (!newQuestion.question.trim()) return;

                const questionToAdd = {
                  ...newQuestion,
                  id: allQuestions.length + 1
                };

                setCustomQuestions((prev) => [...prev, questionToAdd]);

                setNewQuestion({
                  question: "",
                  options: ["", "", "", ""],
                  answer: 0,
                  explanation: "",
                  topic: "Custom",
    subject: "Polity"
                });
              }}
              className="px-6 py-3 rounded-2xl bg-green-600 text-white font-semibold"
            >
              Save Question
            </button>
          </div>
        )}

        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 border-b border-slate-300">
          {visibleQuestions.map((q, index) => {
            const status = getQuestionStatus(q, answers, submittedQuestions);
            const isCurrent = currentQuestion?.id === q.id;
            let style = "bg-slate-200 text-slate-800 hover:bg-slate-300";
            if (status === "correct") style = "bg-green-500 text-white hover:bg-green-600";
            if (status === "wrong") style = "bg-red-500 text-white hover:bg-red-600";
            if (isCurrent) style = "bg-blue-600 text-white ring-4 ring-blue-200";
            return (
              <button key={q.id} onClick={() => goToQuestionId(q.id)} className={`min-w-[48px] h-[48px] rounded-2xl font-bold transition-all ${style}`} title={`Question ${q.id}`}>
                {q.id}
              </button>
            );
          })}
        </div>

        {visibleQuestions.length === 0 || !currentQuestion ? (
          <div className={`border rounded-3xl p-8 text-center ${softPanel}`}>
            <h2 className={`text-2xl font-bold ${headingText}`}>No questions found.</h2>
            <p className={`${mutedText} mt-2`}>Change the search/topic filter, answer some questions, or exit wrong-review mode.</p>
          </div>
        ) : (
          <div className={`border rounded-3xl p-5 md:p-7 ${softPanel}`}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-6">
              <div className="flex-1">
                <p className={`text-sm font-semibold mb-2 ${mutedText}`}>
                  Question {currentQuestion.id} • Showing {currentIndexInVisible + 1} of {visibleQuestions.length}
                </p>
                <h2 className={`text-xl md:text-2xl font-bold whitespace-pre-line leading-relaxed ${headingText}`}>{currentQuestion.question}</h2>
              </div>

              <div className="flex gap-2 items-center">
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold w-fit">{currentQuestion.topic}</span>
                  <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold w-fit">{currentQuestion.subject}</span>
                </div>
                <button onClick={() => toggleBookmark(currentQuestion.id)} className={`px-4 py-2 rounded-full text-sm font-bold ${bookmarked[currentQuestion.id] ? "bg-yellow-500 text-white" : "bg-slate-200 text-slate-700"}`}>
                  {bookmarked[currentQuestion.id] ? "★" : "☆"}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option, optionIndex) => {
                const selected = selectedAnswer === optionIndex;
                const correct = currentQuestion.answer === optionIndex;
                let style = selected ? "border-blue-500 bg-blue-50 text-slate-900" : "border-slate-300 bg-white hover:border-blue-400 text-slate-900";
                if (isCurrentSubmitted) {
                  if (correct) style = "border-green-500 bg-green-100 text-slate-900";
                  if (selected && !correct) style = "border-red-500 bg-red-100 text-slate-900";
                }
                return (
                  <button key={optionIndex} onClick={() => handleSelect(currentQuestion.id, optionIndex)} className={`w-full text-left border p-4 rounded-2xl transition-all ${style}`}>
                    <span className="font-bold mr-3">{String.fromCharCode(65 + optionIndex)}.</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {isCurrentSubmitted && showExplanation && (
              <div className="mt-6 bg-white border rounded-2xl p-5 text-slate-900">
                <h3 className="font-bold text-lg mb-2">Explanation</h3>
                <p className="leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-4 mt-8">
              <button onClick={() => setShowExplanation((prev) => !prev)} className="px-6 py-3 rounded-2xl bg-yellow-500 text-white font-semibold">
                {showExplanation ? "Hide Explanation" : "Show Explanation"}
              </button>
              <button onClick={goToPrevious} disabled={currentIndexInVisible <= 0} className="px-6 py-3 rounded-2xl bg-slate-300 text-slate-900 disabled:opacity-50 font-semibold">Previous</button>
              {!isCurrentSubmitted ? (
                <button onClick={submitCurrent} disabled={selectedAnswer === undefined} className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 font-semibold">Submit Answer</button>
              ) : (
                <span className="px-6 py-3 rounded-2xl bg-slate-200 text-slate-700 font-semibold">Submitted</span>
              )}
              <button onClick={goToNext} disabled={currentIndexInVisible >= visibleQuestions.length - 1} className="px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white disabled:opacity-50 font-semibold">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
