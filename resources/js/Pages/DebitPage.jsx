import AppLayout from "@/Layouts/AppLayout";

const DebitPage = () => {
    return (
        <AppLayout>
            <table className="table table-bordered table-responsive table-hover text-nowrap mb-0">
                <thead className="table-secondary text-center align-middle sticky-top ">
                    <tr>
                        <th
                            rowSpan={4}
                            className="position-sticky z-1 start-0 text-wrap">
                            क्र० सं०
                        </th>
                        <th rowSpan={4}>बाऊचर संख्या</th>
                        <th rowSpan={4}>खाते का पृष्ठ</th>
                        <th rowSpan={4}>किसे दिया</th>
                        <th rowSpan={4}>ग्राम</th>
                        <th rowSpan={4}>चैक नम्बर</th>
                        <th colSpan={2}>कुल रूपया जो दिया गया</th>
                        <th rowSpan={4}>हिस्सा वापसी</th>
                        <th colSpan={4}>ऋण जो दिया गया कृषक सदस्यों को</th>
                        <th rowSpan={4}>मध्यकालीन ऋण</th>
                        <th rowSpan={4}>सदस्यों को उपभोग अल्पकालीन ऋण</th>
                        <th colSpan={4}>अमानत वापसी</th>
                        <th colSpan={5}>ऋण जो सहकारी बैंक को अदा किया</th>
                        <th colSpan={2}>सूद जो दिया गया</th>
                        <th colSpan={6}>रूपया बाहर लगाया या अदा किया गया</th>
                        <th colSpan={6}>माल जो खरीद किया</th>
                        <th rowSpan={4}>सायर खर्च</th>
                        <th rowSpan={4}>अन्य धन जो सदस्यों को दिया गया</th>
                        <th rowSpan={4}>अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा दिया गया</th>
                        <th rowSpan={4}>अन्य व्यय</th>
                        <th rowSpan={4}>शेष रोकड</th>
                        <th rowSpan={4}>विवरण लिखने वाले खजान्ची/इन्चार्ज के हस्ताक्षर</th>
                    </tr>

                    <tr>
                        <th rowSpan={3}>नगद</th>
                        <th rowSpan={3}>ट्रांसफर द्वारा</th>
                        <th colSpan={4}>अल्पकालीन ऋण</th>
                        <th colSpan={2}>सदस्यों को</th>
                        <th rowSpan={3}>ग्रामीण बचत केन्द्र</th>
                        <th rowSpan={3}>समिति को</th>
                        <th colSpan={2}>अल्पकालीन ऋण</th>
                        <th rowSpan={3}>अकृषक उपभोग</th>
                        <th rowSpan={3}>मध्यकालीन</th>
                        <th rowSpan={3}>कैश एण्ड कैरी</th>
                        <th rowSpan={3}>ऋण पर</th>
                        <th rowSpan={3}>अमानतों पर</th>
                        <th colSpan={4}>को-आपरेटिव बैंक में</th>
                        <th rowSpan={3}>इफको/ कृभको</th>
                        <th rowSpan={3}>समितियों से</th>
                        <th colSpan={6}>बिक्री की वस्तु</th>
                    </tr>

                    <tr>
                        <th colSpan={2}>बडे कृषक</th>
                        <th colSpan={2}>छोटे कृषक</th>
                        <th rowSpan={2}>सदस्यों को</th>
                        <th rowSpan={2}>गैर सदस्यों को</th>
                        <th rowSpan={2}>बडे कृषक</th>
                        <th rowSpan={2}>छोटे कृषक</th>
                        <th rowSpan={2}>प्रबन्धकीय खाता</th>
                        <th rowSpan={2}>सी0सी0एल0 ब्ण्ब्ण्स्ण्</th>
                        <th rowSpan={2}>कैश एण्ड कैरी</th>
                        <th rowSpan={2}>अन्य</th>
                        <th rowSpan={2}>खाद</th>
                        <th rowSpan={2}></th>
                        <th rowSpan={2}></th>
                        <th rowSpan={2}></th>
                        <th rowSpan={2}>स्टेशनरी</th>
                        <th rowSpan={2}>डैड स्टॉक</th>
                    </tr>

                    <tr>
                        <th>नगद</th>
                        <th>खाद</th>
                        <th>नगद</th>
                        <th>खाद</th>
                    </tr>
                </thead>
            </table>
        </AppLayout>
    );
};

export default DebitPage;
