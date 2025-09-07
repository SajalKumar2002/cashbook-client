import AppLayout from "@/Layouts/AppLayout";

const Debit = () => {
    return (
        <AppLayout>
            <table className="table table-bordered table-responsive table-hover text-nowrap mb-0">
                <thead className="table-secondary text-center align-middle sticky-top ">
                    <tr>
                        <th
                            rowSpan="4"
                            className="position-sticky z-1 start-0 text-wrap"
                        >
                            क्र० सं०
                        </th>
                        <th rowspan="4">बाऊचर संख्या</th>
                        <th rowspan="4">खाते का पृष्ठ</th>
                        <th rowspan="4">किसे दिया</th>
                        <th rowspan="4">ग्राम</th>
                        <th rowspan="4">चैक नम्बर</th>
                        <th colspan="2">कुल रूपया जो दिया गया</th>
                        <th rowspan="4">हिस्सा वापसी</th>
                        <th colspan="4">ऋण जो दिया गया कृषक सदस्यों को</th>
                        <th rowspan="4">मध्यकालीन ऋण</th>
                        <th rowspan="4">सदस्यों को उपभोग अल्पकालीन ऋण</th>
                        <th colspan="4">अमानत वापसी</th>
                        <th colspan="5">ऋण जो सहकारी बैंक को अदा किया</th>
                        <th colspan="2">सूद जो दिया गया</th>
                        <th colspan="6">रूपया बाहर लगाया या अदा किया गया</th>
                        <th colspan="6">माल जो खरीद किया</th>
                        <th rowspan="4">सायर खर्च</th>
                        <th rowspan="4">अन्य धन जो सदस्यों को दिया गया</th>
                        <th rowspan="4">
                            अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा दिया गया
                        </th>
                        <th rowspan="4">अन्य व्यय</th>
                        <th rowspan="4">शेष रोकड</th>
                        <th rowspan="4">
                            विवरण लिखने वाले खजान्ची/इन्चार्ज के हस्ताक्षर
                        </th>
                    </tr>

                    <tr>
                        <th rowspan="3">नगद</th>
                        <th rowspan="3">ट्रांसफर द्वारा</th>
                        <th colspan="4">अल्पकालीन ऋण</th>
                        <th colspan="2">सदस्यों को</th>
                        <th rowspan="3">ग्रामीण बचत केन्द्र</th>
                        <th rowspan="3">समिति को</th>
                        <th colspan="2">अल्पकालीन ऋण</th>
                        <th rowspan="3">अकृषक उपभोग</th>
                        <th rowspan="3">मध्यकालीन</th>
                        <th rowspan="3">कैश एण्ड कैरी</th>
                        <th rowspan="3">ऋण पर</th>
                        <th rowspan="3">अमानतों पर</th>
                        <th colspan="4">को-आपरेटिव बैंक में</th>
                        <th rowspan="3">इफको/ कृभको</th>
                        <th rowspan="3">समितियों से</th>
                        <th colspan="6">बिक्री की वस्तु</th>
                    </tr>

                    <tr>
                        <th colspan="2">बडे कृषक</th>
                        <th colspan="2">छोटे कृषक</th>
                        <th rowspan="2">सदस्यों को</th>
                        <th rowspan="2">गैर सदस्यों को</th>
                        <th rowspan="2">बडे कृषक</th>
                        <th rowspan="2">छोटे कृषक</th>
                        <th rowspan="2">प्रबन्धकीय खाता</th>
                        <th rowspan="2">सी0सी0एल0 ब्ण्ब्ण्स्ण्</th>
                        <th rowspan="2">कैश एण्ड कैरी</th>
                        <th rowspan="2">अन्य</th>
                        <th rowspan="2">खाद</th>
                        <th rowspan="2"></th>
                        <th rowspan="2"></th>
                        <th rowspan="2"></th>
                        <th rowspan="2">स्टेशनरी</th>
                        <th rowspan="2">डैड स्टॉक</th>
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

export default Debit;
