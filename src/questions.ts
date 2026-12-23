export type Question={id:number;slide:number;topic:string;difficulty:'Easy'|'Medium'|'Hard';type:string;en:string;ar:string;options:string[];answer:number;explanation:string;hint?:string};
// Independently written prompts. Each semicolon-delimited line has a distinct learning target.
const raw=`2|Basics|Easy|MCQ|What does KNN stand for?|ماذا يعني اختصار KNN؟|K-Nearest Neighbour|Kernel Neural Network|Known Node Number|Kinetic Neuron Network|0|تعني أقرب K من الجيران.
2|Basics|Easy|MCQ|Is KNN parametric?|هل KNN معلمية؟|Yes|No|Only in regression|Only for images|1|KNN غير معلمية.
2|Basics|Easy|MCQ|Why is KNN called lazy learning?|لماذا تسمى تعلمًا كسولًا؟|It stores examples until prediction|It never predicts|It needs no data|It trains a neural net|0|تؤجل معظم العمل إلى التنبؤ.
2|Basics|Easy|MCQ|Which two tasks can KNN perform?|ما المهمتان اللتان تؤديهما؟|Classification and regression|Clustering and encryption|Sorting and compression|Translation and search|0|تستخدم للتصنيف والانحدار.
2|Basics|Medium|MCQ|What is a feature space?|ما فضاء الخصائص؟|Coordinate space of input variables|List of labels only|Training time|Output probabilities|0|كل محور يمثل خاصية إدخال.
2|Basics|Easy|True / False|KNN makes a fixed distribution assumption.|تفترض KNN توزيعًا ثابتًا.|True|False|Sometimes|Unknown|1|هي غير معلمية.
2|Basics|Medium|MCQ|What is retained for later KNN predictions?|ماذا تحتفظ به KNN للتنبؤ؟|Training examples|Only model weights|Only class names|Only K|0|تحتفظ بأمثلة التدريب.
2|Basics|Medium|Scenario|A new flower needs a species label. Which KNN task?|زهرة جديدة تحتاج تسمية نوع، ما المهمة؟|Classification|Regression|Normalization|Compression|0|النوع فئة.
2|Basics|Medium|Scenario|Predict a house price from nearby examples. Which task?|توقع سعر منزل، ما المهمة؟|Classification|Regression|Clustering|Scaling|1|السعر قيمة عددية.
2|Basics|Hard|MCQ|What makes two examples neighbors in basic KNN?|متى يعد المثالان جارين؟|Small feature-space distance|Same row number|Same file|Equal labels only|0|القرب في فضاء الخصائص.
3|Steps|Easy|MCQ|What is the first KNN step?|ما أول خطوة في KNN؟|Choose K|Vote|Sort distances|Average labels|0|نبدأ باختيار عدد الجيران.
3|Steps|Easy|MCQ|What follows choosing K?|ماذا يلي اختيار K؟|Calculate distances|Delete data|Normalize outputs|Vote immediately|0|تحسب المسافات للنقطة الجديدة.
3|Steps|Easy|MCQ|What happens after computing distances?|ماذا بعد حساب المسافات؟|Sort and select K closest|Train weights|Remove labels|Choose features randomly|0|نرتب ونختار الأقرب.
3|Steps|Easy|MCQ|What is the final classification step?|ما آخر خطوة للتصنيف؟|Majority vote|Distance sum|Feature count|Pixel average|0|تصويت الأغلبية.
3|Steps|Medium|MCQ|What is the final regression step?|ما آخر خطوة للانحدار؟|Average neighbor values|Majority label|Choose farthest|Count features|0|المتوسط الحسابي للقيم.
3|Steps|Medium|Matching|Match sorting with its purpose.|صل الترتيب بهدفه.|Find closest K|Choose largest K|Change labels|Scale age|0|الترتيب يحدد الأقرب.
3|Steps|Medium|True / False|A query point must be labeled before KNN predicts it.|هل يجب معرفة تصنيف النقطة الجديدة أولًا؟|True|False|Only for K=1|Only in regression|1|تصنيفها هو المطلوب توقعه.
3|Steps|Hard|Scenario|If you skip distance calculation, can you identify closest neighbors?|هل يمكن تحديد الأقرب دون مسافة؟|Yes|No|Only for images|Only with large K|1|القرب يحتاج مقياس مسافة.
4|Visual|Easy|Visual|On a scatter plot, what marks the unknown point?|ماذا تمثل النقطة غير المعروفة؟|Query point|Training label|Feature axis|Decision cost|0|هي النقطة التي نريد تصنيفها.
4|Visual|Easy|Visual|What do X1 and X2 represent?|ماذا يمثل X1 وX2؟|Two features|Two classes|Two algorithms|Two neighbors|0|هما خاصيتا الإدخال.
4|Visual|Medium|Visual|With neighbors A,A,B, which class wins?|جيران A وA وB، من الفائز؟|A|B|Tie|Unknown|0|A تملك صوتين.
4|Visual|Medium|Visual|With neighbors A,B, what is the honest result?|جيران A وB، ما النتيجة؟|A|B|Tie|Regression|2|التصويت متعادل.
4|Visual|Medium|MCQ|Why draw lines to the selected neighbors?|لماذا ترسم خطوط نحو الجيران؟|To show selected distances|To train weights|To set labels|To normalize|0|توضح الصلات والمسافات.
4|Visual|Hard|Scenario|A farther B point is outside the nearest three. Does it vote at K=3?|نقطة B بعيدة خارج أقرب ثلاثة، هل تصوت؟|Yes|No|Only if blue|Only on X2|1|التصويت للجيران المختارين فقط.
5|Distance|Easy|MCQ|Which metric uses straight-line distance?|أي مقياس يستخدم الخط المستقيم؟|Euclidean|Manhattan|Minkowski only|Vote count|0|المسافة الإقليدية هي الخط المستقيم.
5|Distance|Easy|Calculation|Distance from (1,1) to (4,5)?|المسافة بين (1,1) و(4,5)؟|5|7|25|4|0|الجذر التربيعي لـ 9+16 يساوي 5.
5|Distance|Easy|Calculation|Distance between identical points?|ما مسافة نقطتين متطابقتين؟|0|1|-1|Undefined|0|الفروق كلها صفر.
5|Distance|Medium|Calculation|Distance from (0,0) to (3,4)?|المسافة بين (0,0) و(3,4)؟|5|7|12|25|0|جذر 9+16 يساوي 5.
5|Distance|Medium|Calculation|Distance from (2,3) to (2,8)?|المسافة بين (2,3) و(2,8)؟|5|6|10|25|0|الفرق الأفقي صفر والعمودي 5.
5|Distance|Medium|Calculation|Distance from (-1,2) to (2,2)?|المسافة بين (-1,2) و(2,2)؟|3|1|9|0|0|الفرق الأفقي 3.
5|Distance|Medium|Calculation|Distance from (0,0) to (1,1)?|المسافة بين (0,0) و(1,1)؟|√2|2|1|0|0|جذر 1+1.
5|Distance|Medium|Calculation|Which is closer to (0,0): (2,0) or (2,2)?|أي النقطتين أقرب للأصل؟|(2,0)|(2,2)|Equal|Neither|0|2 أصغر من جذر 8.
5|Distance|Hard|Calculation|Order (1,0),(0,2),(3,0) from origin.|رتب النقاط حسب قربها للأصل.|(1,0),(0,2),(3,0)|(3,0),(0,2),(1,0)|(0,2),(1,0),(3,0)|Equal|0|المسافات 1 و2 و3.
5|Distance|Medium|True / False|Euclidean distance can be negative.|هل يمكن أن تكون المسافة الإقليدية سالبة؟|True|False|Only with negatives|Only in 3D|1|الجذر التربيعي غير سالب.
5|Distance|Hard|Calculation|Squared distance between (1,2) and (4,6)?|مربع المسافة بين النقطتين؟|25|5|7|49|0|9+16=25.
5|Distance|Medium|Fill|Complete: Euclidean distance takes a square ___.|أكمل: المسافة الإقليدية تأخذ الجذر ___.|root|mean|vote|label|0|بعد جمع مربعات الفروق نأخذ الجذر.
5|Distance|Hard|Calculation|Distance from (-2,-3) to (1,1)?|المسافة بين (-2,-3) و(1,1)؟|5|7|25|√7|0|الفروق 3 و4.
5|Distance|Medium|MCQ|Which listed metrics appear in slide 5?|أي مقاييس ظهرت في السلايد؟|Euclidean, Manhattan, Minkowski|Cosine only|Hamming only|Jaccard only|0|الثلاثة مذكورة.
5|Distance|Hard|Calculation|Query (0,0): distances to A(1,0),B(0,2),C(0,3). Nearest two?|أقرب نقطتين للأصل؟|A and B|B and C|A and C|All three|0|المسافات 1 و2 و3.
6|Choosing K|Easy|MCQ|What may happen with a very small K?|ماذا قد يحدث مع K صغيرة؟|Overfitting|Guaranteed accuracy|No prediction|More features|0|تزداد الحساسية للضوضاء.
6|Choosing K|Easy|MCQ|What may happen with a very large K?|ماذا قد يحدث مع K كبيرة؟|Underfitting|More noise sensitivity|Zero cost|More dimensions|0|قد يصبح القرار مفرط التبسيط.
6|Choosing K|Medium|MCQ|How do decision boundaries often change as K grows?|كيف تتغير حدود القرار بزيادة K؟|Smoother|Always jagged|Disappear always|Become random|0|تصبح أنعم غالبًا.
6|Choosing K|Medium|True / False|One K value is ideal for every dataset.|هل توجد K مثالية لكل البيانات؟|True|False|Only K=3|Only K=5|1|تعتمد على البيانات.
6|Choosing K|Medium|True / False|Increasing K guarantees better accuracy.|هل زيادة K تضمن دقة أعلى؟|True|False|Only in 2D|Only for images|1|لا يوجد ضمان.
6|Choosing K|Medium|Scenario|A lone mislabeled point flips K=1. What issue is shown?|نقطة شاذة قلبت نتيجة K=1، ما المشكلة؟|Noise sensitivity|Underfitting|Scaling success|Regression|0|K الصغيرة حساسة للنقاط الفردية.
6|Choosing K|Hard|Scenario|K equals all training points. What concern rises?|K تساوي جميع نقاط التدريب، ما الخطر؟|Underfitting|Overfitting only|No votes|Invalid K|0|قد تهيمن الأغلبية العامة.
6|Choosing K|Hard|MCQ|Which K is invalid for 8 training examples?|أي K غير صالحة لثماني نقاط؟|9|8|3|1|0|K لا تتجاوز عدد النقاط.
6|Choosing K|Medium|MCQ|Which K is always invalid?|أي K غير صالحة دائمًا؟|0|1|2|3|0|يجب أن تكون K على الأقل 1.
6|Choosing K|Hard|Scenario|A complex boundary follows a noisy point. Which change might smooth it?|حد معقد يتبع ضوضاء، ماذا قد ينعمّه؟|Increase K moderately|Set K to 0|Add dimensions|Remove labels|0|زيادة معتدلة تقلل الحساسية.
7|Pros|Easy|MCQ|Which is a KNN advantage?|ما ميزة KNN؟|Simple implementation|Always fastest prediction|No stored data|Perfect at any scale|0|بسيطة التنفيذ.
7|Pros|Easy|True / False|KNN assumes a specific data distribution.|هل تفترض KNN توزيعًا معينًا؟|True|False|For K=1|Only for regression|1|لا تفترض توزيعا محددا.
7|Pros|Medium|MCQ|Which dataset size can favor basic KNN?|أي حجم بيانات يناسب KNN الأساسية؟|Small|Only billions|No examples|Infinite|0|تعمل جيدًا مع البيانات الصغيرة.
7|Pros|Medium|MCQ|KNN may work well when the boundary is ___.|تعمل جيدًا عندما يكون الحد ___.|not complex|always random|unknown|very high dimensional|0|الحد غير المعقد يناسبها.
7|Pros|Medium|Matching|Match non-parametric with its meaning.|صل غير معلمية بمعناها.|No fixed distribution form|No training data|No labels|No K|0|لا تفرض شكل توزيع محددا.
7|Pros|Hard|Scenario|You need a straightforward baseline on a small dataset. Which property helps?|خط أساس بسيط لبيانات صغيرة، ما الخاصية المساعدة؟|Ease of implementation|Instant large-data prediction|No distance metric|No features|0|KNN سهلة التطبيق.
8|Cons|Easy|MCQ|Why does prediction slow as the dataset grows?|لماذا يبطؤ التنبؤ مع زيادة البيانات؟|More distances to compute|Fewer labels|Smaller K always|No query point|0|تحسب مسافات لعدد أكبر.
8|Cons|Easy|MCQ|What does p represent?|ماذا يمثل p؟|Number of input features|Number of neighbors|Number of classes|Number of votes|0|p عدد الخصائص.
8|Cons|Easy|MCQ|What does K represent?|ماذا تمثل K؟|Number of neighbors|Number of features|Dataset size|Salary range|0|K عدد الجيران.
8|Cons|Medium|MCQ|Why scale features?|لماذا نضبط مقياس الخصائص؟|Make distances meaningful|Increase labels|Remove K|Guarantee accuracy|0|نحد من هيمنة نطاق كبير.
8|Cons|Medium|Scenario|Age differs by 5, salary by 3000. Which may dominate raw distance?|العمر يختلف 5 والراتب 3000، أيهما يهيمن؟|Salary|Age|Both equally|Neither|0|فرق الراتب أكبر عدديًا.
8|Cons|Medium|True / False|Normalization can help compare features on different scales.|هل يساعد التطبيع على مقارنة خصائص مختلفة النطاق؟|True|False|Only for labels|Only when K=1|0|يضعها على مقياس مشترك.
8|Cons|Medium|MCQ|Curse of dimensionality concerns growth of what?|بماذا ترتبط لعنة الأبعاد؟|Input features|Class labels only|K alone|Questions|0|زيادة عدد الخصائص.
8|Cons|Hard|Scenario|Adding many irrelevant features may weaken which concept?|خصائص غير مهمة كثيرة تضعف ماذا؟|Meaningful distance|Number of labels|K validity|Training examples|0|يصعب تمييز القرب المفيد.
8|Cons|Hard|MCQ|What is the basic brute-force distance count for one query among n points?|كم حساب مسافة لاستعلام واحد بين n نقاط؟|n|K|p only|n² always|0|مسافة لكل نقطة تدريب.
8|Cons|Medium|Matching|Match feature scaling to its goal.|صل ضبط المقياس بهدفه.|Comparable contributions|More classes|Fewer examples|Guaranteed tie|0|يوازن مساهمات الخصائص.
8|Cons|Hard|True / False|p and dataset size are the same quantity.|هل p وحجم البيانات شيء واحد؟|True|False|At K=1|In regression|1|p عدد الخصائص لا العينات.
8|Cons|Hard|Scenario|All salary values equal. What should min-max scaling avoid?|كل الرواتب متساوية، ماذا يجب تجنب؟|Division by zero|Majority voting|Distance sorting|Classification|0|max-min يساوي صفرا.
9|Applications|Easy|MCQ|Which slide 9 application uses pixels?|أي تطبيق يستخدم البكسلات؟|Image recognition|Salary scaling|K selection|Training cost|0|أنماط شدة البكسلات للصور.
9|Applications|Easy|MCQ|Which application compares users?|أي تطبيق يقارن المستخدمين؟|Recommendations|Distance formula|Feature scaling|Noise detection|0|التوصية تعتمد تشابه المستخدمين.
9|Applications|Easy|MCQ|Which application uses patient history?|أي تطبيق يستخدم تاريخ المريض؟|Medical diagnosis example|Image pixels|Voting games|Salary comparison|0|مثال تعليمي لتشابه بيانات المرضى.
9|Applications|Medium|Scenario|Similar readers liked book X. What application is this?|قراء متشابهون أحبوا كتابًا، ما التطبيق؟|Recommendation|Image recognition|Scaling|Regression formula|0|نظام توصية.
9|Applications|Medium|Scenario|A tiny pixel grid is classified as digit 3. What application?|شبكة بكسلات تصنف رقمًا، ما التطبيق؟|Image recognition|Medical diagnosis|User similarity|Feature scaling|0|التعرف على الصور.
9|Applications|Medium|MCQ|What represents an image in the slide example?|ماذا يمثل الصورة في المثال؟|Pixel intensity patterns|Patient history|User rating|K value|0|أنماط شدة البكسلات.
9|Applications|Hard|True / False|A classroom KNN medical example is a real clinical diagnosis.|هل المثال الطبي الدراسي تشخيص فعلي؟|True|False|For large K|For scaled data|1|هو مثال تعليمي فقط.
9|Applications|Hard|Matching|Match test results to the application.|صل نتائج الاختبارات بالتطبيق.|Medical example|Image recognition|Recommendations|K tuning|0|نتائج الفحوص في المثال الطبي.
5|Distance|Hard|Calculation|Distance from (1,1) to (1,6)?|المسافة بين (1,1) و(1,6)؟|5|6|7|25|0|فرق المحور الثاني 5.
5|Distance|Hard|Calculation|Distance from (3,4) to (0,0)?|المسافة إلى الأصل من (3,4)؟|5|1|7|25|0|مثلث 3-4-5.
5|Distance|Hard|Calculation|Distance from (0,0) to (6,8)?|المسافة من الأصل إلى (6,8)؟|10|14|100|2|0|جذر 36+64 يساوي 10.
5|Distance|Hard|Calculation|Distance from (2,2) to (5,6)?|المسافة بين (2,2) و(5,6)؟|5|7|25|√7|0|الفروق 3 و4.
5|Distance|Hard|Calculation|Which is closest to query (2,2): (2,3),(4,2),(5,2)?|أي نقطة الأقرب إلى (2,2)؟|(2,3)|(4,2)|(5,2)|All equal|0|المسافات 1 و2 و3.
5|Distance|Hard|Calculation|For values 2,4,9 among K=3 regression neighbors, predict what?|قيم جيران الانحدار 2 و4 و9، ما التوقع؟|5|15|3|9|0|المتوسط 15÷3=5.
3|Steps|Hard|Calculation|For regression neighbors 10 and 14, what is the output?|لجارين بقيم 10 و14، ما الناتج؟|12|24|10|14|0|المتوسط 12.
4|Visual|Hard|Visual|With A,A,B,B among four neighbors, what is the vote?|A وA وB وB بين أربعة جيران، ما التصويت؟|Tie|A|B|No neighbors|0|صوتان لكل فئة.
4|Visual|Hard|Visual|At K=1, which point votes?|عند K=1، أي نقطة تصوت؟|Only nearest|All points|Only farthest|None|0|أقرب نقطة وحدها.
4|Visual|Hard|Visual|If two points are equally nearest, what needs an explicit rule?|نقطتان متساويتان في المسافة، ماذا نحتاج؟|Tie handling|Feature deletion|More axes|Salary normalization|0|يجب توضيح كسر التعادل.
6|Choosing K|Hard|Scenario|If local minority patterns disappear with larger K, what issue might appear?|اختفاء أنماط محلية مع K كبيرة، ما المشكلة؟|Underfitting|Overfitting|Negative distance|Zero features|0|القرار أصبح مفرط التنعيم.
6|Choosing K|Hard|Scenario|If K=1 memorizes a mislabeled neighbor, what issue appears?|K=1 اتبعت جارا خاطئ التصنيف، ما المشكلة؟|Overfitting|Underfitting|No labels|No distances|0|حساسية عالية للضوضاء.
8|Cons|Hard|Scenario|If one feature spans 0–1 and another 0–100000, what should be considered?|خاصية 0–1 وأخرى 0–100000، ماذا نراعي؟|Feature scaling|Increase K to all|Remove labels|Ignore distance|0|اختلاف النطاق يغير مساهمة المسافة.
8|Cons|Hard|MCQ|How many brute-force distances for 3 queries over 20 examples?|كم حساب مسافة لثلاثة استعلامات وعشرين نقطة؟|60|20|23|400|0|3×20=60.
8|Cons|Medium|Fill|Complete: KNN prediction cost grows with dataset ___.|أكمل: تكلفة التنبؤ تنمو مع حجم ___.|size|label|color|name|0|عدد النقاط يؤثر في عدد الحسابات.
2|Basics|Medium|Fill|Complete: KNN is a ___ learning algorithm.|أكمل: KNN خوارزمية تعلم ___.|lazy|eager|deep|random|0|تؤجل الحساب إلى التنبؤ.
2|Basics|Medium|Matching|Match classification to its output.|صل التصنيف بمخرجه.|Category label|Numeric mean|Feature count|Distance only|0|التصنيف ينتج فئة.
2|Basics|Medium|Matching|Match regression to its output.|صل الانحدار بمخرجه.|Numeric value|Category name|Axis label|Neighbor ID|0|الانحدار ينتج قيمة عددية.
5|Distance|Medium|Fill|Complete: the squared coordinate differences are ___.|أكمل: مربعات الفروق بين الإحداثيات ___.|summed|voted|sorted as labels|ignored|0|نجمع مربعات الفروق.
6|Choosing K|Medium|Matching|Match small K to its common risk.|صل K الصغيرة بخطرها.|High noise sensitivity|Guaranteed smoothness|No prediction cost|No distances|0|تتأثر بالضوضاء.
6|Choosing K|Medium|Matching|Match large K to its common risk.|صل K الكبيرة بخطرها.|Potential underfitting|Always overfitting|Negative distance|No neighbors|0|قد تفقد الأنماط المحلية.
7|Pros|Medium|True / False|KNN is relatively easy to implement.|هل KNN سهلة التنفيذ نسبيًا؟|True|False|Only for p=1|Only for K=1|0|هذه ميزة مذكورة.
8|Cons|Medium|True / False|A larger training set can make brute-force KNN prediction slower.|هل زيادة البيانات قد تبطئ التنبؤ؟|True|False|Only for regression|Only in 3D|0|يلزم حساب مسافات أكثر.
9|Applications|Medium|Matching|Match user similarity to its application.|صل تشابه المستخدمين بتطبيقه.|Recommendation system|Image recognition|Euclidean formula|K selection|0|يستخدم في التوصيات.
5|Distance|Hard|Calculation|Query (0,0), A(1,1), B(0,3): which is nearer?|النقطة الأقرب للأصل بين A وB؟|A|B|Equal|Neither|0|جذر 2 أصغر من 3.
5|Distance|Hard|Calculation|Distance from (-3,0) to (0,4)?|المسافة بين (-3,0) و(0,4)؟|5|7|1|25|0|الفروق 3 و4.
3|Steps|Hard|Scenario|For labels A,B,B among selected neighbors, what label results?|A وB وB بين الجيران، ما التصنيف؟|B|A|Tie|Numeric average|0|B لديها صوتان.
8|Cons|Hard|MCQ|What does normalization primarily address in distance calculations?|ماذا يعالج التطبيع في حساب المسافة؟|Unequal feature scales|Missing K|Class tie only|Query labels|0|يجعل مساهمات الخصائص قابلة للمقارنة.
9|Applications|Hard|Scenario|Patient history and tests are compared in a classroom demonstration. Which task may it illustrate?|تاريخ وفحوص مرضى في مثال دراسي، ما التطبيق؟|Medical diagnosis example|Pixel recognition|Salary scaling|Feature counting|0|مثال تعليمي طبي.
6|Choosing K|Hard|True / False|A smoother boundary always means better predictions.|هل الحد الأنعم يعني دائمًا توقعات أفضل؟|True|False|Only if K=1|Only with two features|1|قد يؤدي التنعيم الزائد إلى نقص التوافق.`;
export const questions:Question[]=raw.split('\n').map((line,i)=>{const [slide,topic,difficulty,type,en,ar,a,b,c,d,answer,explanation]=line.split('|');return{id:i+1,slide:+slide,topic,difficulty:difficulty as Question['difficulty'],type,en,ar,options:[a,b,c,d],answer:+answer,explanation}});
