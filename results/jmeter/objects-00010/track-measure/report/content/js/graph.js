/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 33.0, "minX": 0.0, "maxY": 2808.0, "series": [{"data": [[0.0, 33.0], [0.1, 70.0], [0.2, 111.0], [0.3, 143.0], [0.4, 176.0], [0.5, 189.0], [0.6, 210.0], [0.7, 230.0], [0.8, 247.0], [0.9, 263.0], [1.0, 274.0], [1.1, 300.0], [1.2, 314.0], [1.3, 329.0], [1.4, 338.0], [1.5, 349.0], [1.6, 370.0], [1.7, 404.0], [1.8, 418.0], [1.9, 428.0], [2.0, 443.0], [2.1, 454.0], [2.2, 474.0], [2.3, 481.0], [2.4, 487.0], [2.5, 499.0], [2.6, 502.0], [2.7, 510.0], [2.8, 512.0], [2.9, 515.0], [3.0, 518.0], [3.1, 521.0], [3.2, 526.0], [3.3, 528.0], [3.4, 533.0], [3.5, 543.0], [3.6, 550.0], [3.7, 560.0], [3.8, 565.0], [3.9, 568.0], [4.0, 574.0], [4.1, 577.0], [4.2, 585.0], [4.3, 590.0], [4.4, 595.0], [4.5, 599.0], [4.6, 605.0], [4.7, 607.0], [4.8, 613.0], [4.9, 616.0], [5.0, 619.0], [5.1, 622.0], [5.2, 629.0], [5.3, 633.0], [5.4, 638.0], [5.5, 645.0], [5.6, 648.0], [5.7, 652.0], [5.8, 656.0], [5.9, 660.0], [6.0, 663.0], [6.1, 667.0], [6.2, 671.0], [6.3, 675.0], [6.4, 678.0], [6.5, 681.0], [6.6, 682.0], [6.7, 686.0], [6.8, 688.0], [6.9, 693.0], [7.0, 696.0], [7.1, 699.0], [7.2, 702.0], [7.3, 705.0], [7.4, 707.0], [7.5, 711.0], [7.6, 715.0], [7.7, 717.0], [7.8, 721.0], [7.9, 723.0], [8.0, 725.0], [8.1, 726.0], [8.2, 728.0], [8.3, 730.0], [8.4, 731.0], [8.5, 733.0], [8.6, 735.0], [8.7, 736.0], [8.8, 737.0], [8.9, 740.0], [9.0, 741.0], [9.1, 743.0], [9.2, 744.0], [9.3, 746.0], [9.4, 747.0], [9.5, 748.0], [9.6, 749.0], [9.7, 750.0], [9.8, 751.0], [9.9, 752.0], [10.0, 753.0], [10.1, 754.0], [10.2, 755.0], [10.3, 755.0], [10.4, 756.0], [10.5, 756.0], [10.6, 757.0], [10.7, 758.0], [10.8, 759.0], [10.9, 760.0], [11.0, 761.0], [11.1, 762.0], [11.2, 763.0], [11.3, 764.0], [11.4, 766.0], [11.5, 766.0], [11.6, 768.0], [11.7, 768.0], [11.8, 768.0], [11.9, 769.0], [12.0, 769.0], [12.1, 770.0], [12.2, 771.0], [12.3, 771.0], [12.4, 772.0], [12.5, 773.0], [12.6, 774.0], [12.7, 774.0], [12.8, 774.0], [12.9, 775.0], [13.0, 776.0], [13.1, 776.0], [13.2, 777.0], [13.3, 777.0], [13.4, 778.0], [13.5, 778.0], [13.6, 779.0], [13.7, 779.0], [13.8, 780.0], [13.9, 781.0], [14.0, 782.0], [14.1, 782.0], [14.2, 783.0], [14.3, 784.0], [14.4, 785.0], [14.5, 786.0], [14.6, 787.0], [14.7, 787.0], [14.8, 788.0], [14.9, 789.0], [15.0, 790.0], [15.1, 791.0], [15.2, 792.0], [15.3, 793.0], [15.4, 793.0], [15.5, 794.0], [15.6, 795.0], [15.7, 796.0], [15.8, 798.0], [15.9, 799.0], [16.0, 799.0], [16.1, 801.0], [16.2, 802.0], [16.3, 803.0], [16.4, 803.0], [16.5, 804.0], [16.6, 805.0], [16.7, 806.0], [16.8, 807.0], [16.9, 808.0], [17.0, 809.0], [17.1, 809.0], [17.2, 810.0], [17.3, 811.0], [17.4, 812.0], [17.5, 812.0], [17.6, 814.0], [17.7, 815.0], [17.8, 817.0], [17.9, 817.0], [18.0, 817.0], [18.1, 818.0], [18.2, 818.0], [18.3, 819.0], [18.4, 819.0], [18.5, 820.0], [18.6, 821.0], [18.7, 821.0], [18.8, 822.0], [18.9, 823.0], [19.0, 824.0], [19.1, 824.0], [19.2, 826.0], [19.3, 826.0], [19.4, 828.0], [19.5, 829.0], [19.6, 830.0], [19.7, 830.0], [19.8, 831.0], [19.9, 832.0], [20.0, 833.0], [20.1, 833.0], [20.2, 834.0], [20.3, 835.0], [20.4, 836.0], [20.5, 836.0], [20.6, 837.0], [20.7, 838.0], [20.8, 838.0], [20.9, 839.0], [21.0, 841.0], [21.1, 841.0], [21.2, 842.0], [21.3, 843.0], [21.4, 844.0], [21.5, 844.0], [21.6, 845.0], [21.7, 845.0], [21.8, 845.0], [21.9, 846.0], [22.0, 847.0], [22.1, 847.0], [22.2, 848.0], [22.3, 849.0], [22.4, 850.0], [22.5, 850.0], [22.6, 851.0], [22.7, 852.0], [22.8, 853.0], [22.9, 853.0], [23.0, 854.0], [23.1, 855.0], [23.2, 855.0], [23.3, 856.0], [23.4, 856.0], [23.5, 856.0], [23.6, 856.0], [23.7, 857.0], [23.8, 858.0], [23.9, 858.0], [24.0, 858.0], [24.1, 859.0], [24.2, 859.0], [24.3, 860.0], [24.4, 860.0], [24.5, 861.0], [24.6, 861.0], [24.7, 862.0], [24.8, 862.0], [24.9, 862.0], [25.0, 863.0], [25.1, 864.0], [25.2, 864.0], [25.3, 865.0], [25.4, 865.0], [25.5, 866.0], [25.6, 866.0], [25.7, 867.0], [25.8, 867.0], [25.9, 868.0], [26.0, 869.0], [26.1, 870.0], [26.2, 870.0], [26.3, 870.0], [26.4, 871.0], [26.5, 871.0], [26.6, 873.0], [26.7, 874.0], [26.8, 874.0], [26.9, 874.0], [27.0, 875.0], [27.1, 875.0], [27.2, 876.0], [27.3, 876.0], [27.4, 876.0], [27.5, 877.0], [27.6, 878.0], [27.7, 878.0], [27.8, 879.0], [27.9, 880.0], [28.0, 880.0], [28.1, 881.0], [28.2, 881.0], [28.3, 882.0], [28.4, 882.0], [28.5, 883.0], [28.6, 883.0], [28.7, 885.0], [28.8, 885.0], [28.9, 886.0], [29.0, 886.0], [29.1, 887.0], [29.2, 888.0], [29.3, 889.0], [29.4, 890.0], [29.5, 891.0], [29.6, 892.0], [29.7, 893.0], [29.8, 893.0], [29.9, 894.0], [30.0, 894.0], [30.1, 895.0], [30.2, 895.0], [30.3, 896.0], [30.4, 897.0], [30.5, 897.0], [30.6, 898.0], [30.7, 898.0], [30.8, 899.0], [30.9, 899.0], [31.0, 899.0], [31.1, 900.0], [31.2, 901.0], [31.3, 902.0], [31.4, 902.0], [31.5, 903.0], [31.6, 903.0], [31.7, 904.0], [31.8, 905.0], [31.9, 906.0], [32.0, 906.0], [32.1, 906.0], [32.2, 907.0], [32.3, 907.0], [32.4, 908.0], [32.5, 909.0], [32.6, 910.0], [32.7, 910.0], [32.8, 910.0], [32.9, 911.0], [33.0, 911.0], [33.1, 912.0], [33.2, 912.0], [33.3, 913.0], [33.4, 914.0], [33.5, 914.0], [33.6, 914.0], [33.7, 915.0], [33.8, 916.0], [33.9, 916.0], [34.0, 916.0], [34.1, 917.0], [34.2, 918.0], [34.3, 919.0], [34.4, 919.0], [34.5, 920.0], [34.6, 921.0], [34.7, 922.0], [34.8, 923.0], [34.9, 923.0], [35.0, 924.0], [35.1, 925.0], [35.2, 925.0], [35.3, 926.0], [35.4, 927.0], [35.5, 927.0], [35.6, 928.0], [35.7, 928.0], [35.8, 929.0], [35.9, 929.0], [36.0, 930.0], [36.1, 931.0], [36.2, 931.0], [36.3, 932.0], [36.4, 933.0], [36.5, 934.0], [36.6, 934.0], [36.7, 935.0], [36.8, 936.0], [36.9, 936.0], [37.0, 937.0], [37.1, 937.0], [37.2, 937.0], [37.3, 938.0], [37.4, 938.0], [37.5, 939.0], [37.6, 939.0], [37.7, 940.0], [37.8, 940.0], [37.9, 940.0], [38.0, 941.0], [38.1, 941.0], [38.2, 942.0], [38.3, 942.0], [38.4, 943.0], [38.5, 943.0], [38.6, 943.0], [38.7, 944.0], [38.8, 944.0], [38.9, 945.0], [39.0, 945.0], [39.1, 946.0], [39.2, 946.0], [39.3, 947.0], [39.4, 948.0], [39.5, 948.0], [39.6, 948.0], [39.7, 949.0], [39.8, 950.0], [39.9, 951.0], [40.0, 951.0], [40.1, 951.0], [40.2, 952.0], [40.3, 952.0], [40.4, 953.0], [40.5, 953.0], [40.6, 954.0], [40.7, 955.0], [40.8, 956.0], [40.9, 956.0], [41.0, 957.0], [41.1, 957.0], [41.2, 957.0], [41.3, 958.0], [41.4, 959.0], [41.5, 959.0], [41.6, 960.0], [41.7, 961.0], [41.8, 961.0], [41.9, 961.0], [42.0, 962.0], [42.1, 963.0], [42.2, 964.0], [42.3, 964.0], [42.4, 965.0], [42.5, 966.0], [42.6, 966.0], [42.7, 966.0], [42.8, 967.0], [42.9, 967.0], [43.0, 968.0], [43.1, 968.0], [43.2, 968.0], [43.3, 969.0], [43.4, 969.0], [43.5, 970.0], [43.6, 970.0], [43.7, 970.0], [43.8, 971.0], [43.9, 971.0], [44.0, 972.0], [44.1, 972.0], [44.2, 973.0], [44.3, 974.0], [44.4, 974.0], [44.5, 974.0], [44.6, 975.0], [44.7, 976.0], [44.8, 976.0], [44.9, 977.0], [45.0, 977.0], [45.1, 978.0], [45.2, 979.0], [45.3, 979.0], [45.4, 980.0], [45.5, 980.0], [45.6, 980.0], [45.7, 981.0], [45.8, 981.0], [45.9, 982.0], [46.0, 983.0], [46.1, 984.0], [46.2, 985.0], [46.3, 985.0], [46.4, 986.0], [46.5, 986.0], [46.6, 986.0], [46.7, 986.0], [46.8, 987.0], [46.9, 987.0], [47.0, 988.0], [47.1, 989.0], [47.2, 989.0], [47.3, 990.0], [47.4, 990.0], [47.5, 990.0], [47.6, 991.0], [47.7, 991.0], [47.8, 992.0], [47.9, 992.0], [48.0, 992.0], [48.1, 993.0], [48.2, 993.0], [48.3, 994.0], [48.4, 994.0], [48.5, 995.0], [48.6, 996.0], [48.7, 996.0], [48.8, 997.0], [48.9, 997.0], [49.0, 997.0], [49.1, 998.0], [49.2, 998.0], [49.3, 999.0], [49.4, 999.0], [49.5, 1000.0], [49.6, 1001.0], [49.7, 1001.0], [49.8, 1002.0], [49.9, 1002.0], [50.0, 1003.0], [50.1, 1004.0], [50.2, 1004.0], [50.3, 1004.0], [50.4, 1004.0], [50.5, 1005.0], [50.6, 1006.0], [50.7, 1006.0], [50.8, 1007.0], [50.9, 1007.0], [51.0, 1008.0], [51.1, 1008.0], [51.2, 1009.0], [51.3, 1010.0], [51.4, 1010.0], [51.5, 1010.0], [51.6, 1011.0], [51.7, 1011.0], [51.8, 1012.0], [51.9, 1013.0], [52.0, 1014.0], [52.1, 1014.0], [52.2, 1015.0], [52.3, 1015.0], [52.4, 1016.0], [52.5, 1016.0], [52.6, 1016.0], [52.7, 1017.0], [52.8, 1017.0], [52.9, 1017.0], [53.0, 1018.0], [53.1, 1018.0], [53.2, 1018.0], [53.3, 1019.0], [53.4, 1019.0], [53.5, 1019.0], [53.6, 1020.0], [53.7, 1020.0], [53.8, 1020.0], [53.9, 1021.0], [54.0, 1021.0], [54.1, 1021.0], [54.2, 1021.0], [54.3, 1022.0], [54.4, 1022.0], [54.5, 1022.0], [54.6, 1022.0], [54.7, 1023.0], [54.8, 1023.0], [54.9, 1024.0], [55.0, 1024.0], [55.1, 1024.0], [55.2, 1024.0], [55.3, 1025.0], [55.4, 1026.0], [55.5, 1026.0], [55.6, 1027.0], [55.7, 1027.0], [55.8, 1027.0], [55.9, 1028.0], [56.0, 1028.0], [56.1, 1029.0], [56.2, 1029.0], [56.3, 1030.0], [56.4, 1030.0], [56.5, 1031.0], [56.6, 1031.0], [56.7, 1031.0], [56.8, 1031.0], [56.9, 1032.0], [57.0, 1032.0], [57.1, 1033.0], [57.2, 1033.0], [57.3, 1033.0], [57.4, 1034.0], [57.5, 1034.0], [57.6, 1034.0], [57.7, 1034.0], [57.8, 1035.0], [57.9, 1035.0], [58.0, 1035.0], [58.1, 1036.0], [58.2, 1036.0], [58.3, 1036.0], [58.4, 1037.0], [58.5, 1037.0], [58.6, 1037.0], [58.7, 1038.0], [58.8, 1038.0], [58.9, 1038.0], [59.0, 1038.0], [59.1, 1039.0], [59.2, 1039.0], [59.3, 1040.0], [59.4, 1040.0], [59.5, 1040.0], [59.6, 1040.0], [59.7, 1041.0], [59.8, 1041.0], [59.9, 1041.0], [60.0, 1042.0], [60.1, 1042.0], [60.2, 1042.0], [60.3, 1043.0], [60.4, 1043.0], [60.5, 1044.0], [60.6, 1044.0], [60.7, 1044.0], [60.8, 1045.0], [60.9, 1045.0], [61.0, 1045.0], [61.1, 1046.0], [61.2, 1046.0], [61.3, 1046.0], [61.4, 1047.0], [61.5, 1047.0], [61.6, 1048.0], [61.7, 1048.0], [61.8, 1049.0], [61.9, 1049.0], [62.0, 1049.0], [62.1, 1050.0], [62.2, 1050.0], [62.3, 1051.0], [62.4, 1051.0], [62.5, 1051.0], [62.6, 1052.0], [62.7, 1052.0], [62.8, 1052.0], [62.9, 1052.0], [63.0, 1053.0], [63.1, 1053.0], [63.2, 1053.0], [63.3, 1054.0], [63.4, 1054.0], [63.5, 1054.0], [63.6, 1055.0], [63.7, 1055.0], [63.8, 1056.0], [63.9, 1056.0], [64.0, 1057.0], [64.1, 1057.0], [64.2, 1058.0], [64.3, 1058.0], [64.4, 1058.0], [64.5, 1059.0], [64.6, 1059.0], [64.7, 1059.0], [64.8, 1060.0], [64.9, 1060.0], [65.0, 1061.0], [65.1, 1062.0], [65.2, 1062.0], [65.3, 1063.0], [65.4, 1063.0], [65.5, 1063.0], [65.6, 1064.0], [65.7, 1064.0], [65.8, 1064.0], [65.9, 1065.0], [66.0, 1065.0], [66.1, 1065.0], [66.2, 1066.0], [66.3, 1066.0], [66.4, 1066.0], [66.5, 1066.0], [66.6, 1067.0], [66.7, 1067.0], [66.8, 1068.0], [66.9, 1069.0], [67.0, 1069.0], [67.1, 1069.0], [67.2, 1069.0], [67.3, 1070.0], [67.4, 1071.0], [67.5, 1071.0], [67.6, 1072.0], [67.7, 1072.0], [67.8, 1073.0], [67.9, 1073.0], [68.0, 1074.0], [68.1, 1074.0], [68.2, 1075.0], [68.3, 1075.0], [68.4, 1075.0], [68.5, 1077.0], [68.6, 1077.0], [68.7, 1077.0], [68.8, 1078.0], [68.9, 1078.0], [69.0, 1079.0], [69.1, 1080.0], [69.2, 1081.0], [69.3, 1081.0], [69.4, 1082.0], [69.5, 1082.0], [69.6, 1083.0], [69.7, 1084.0], [69.8, 1084.0], [69.9, 1085.0], [70.0, 1085.0], [70.1, 1086.0], [70.2, 1086.0], [70.3, 1087.0], [70.4, 1087.0], [70.5, 1087.0], [70.6, 1088.0], [70.7, 1088.0], [70.8, 1088.0], [70.9, 1089.0], [71.0, 1090.0], [71.1, 1090.0], [71.2, 1091.0], [71.3, 1091.0], [71.4, 1091.0], [71.5, 1092.0], [71.6, 1092.0], [71.7, 1092.0], [71.8, 1093.0], [71.9, 1094.0], [72.0, 1094.0], [72.1, 1094.0], [72.2, 1095.0], [72.3, 1095.0], [72.4, 1096.0], [72.5, 1096.0], [72.6, 1097.0], [72.7, 1097.0], [72.8, 1097.0], [72.9, 1098.0], [73.0, 1099.0], [73.1, 1099.0], [73.2, 1100.0], [73.3, 1100.0], [73.4, 1101.0], [73.5, 1102.0], [73.6, 1102.0], [73.7, 1103.0], [73.8, 1103.0], [73.9, 1103.0], [74.0, 1104.0], [74.1, 1105.0], [74.2, 1105.0], [74.3, 1105.0], [74.4, 1106.0], [74.5, 1107.0], [74.6, 1108.0], [74.7, 1108.0], [74.8, 1109.0], [74.9, 1109.0], [75.0, 1110.0], [75.1, 1111.0], [75.2, 1111.0], [75.3, 1112.0], [75.4, 1113.0], [75.5, 1113.0], [75.6, 1113.0], [75.7, 1114.0], [75.8, 1114.0], [75.9, 1115.0], [76.0, 1116.0], [76.1, 1116.0], [76.2, 1116.0], [76.3, 1117.0], [76.4, 1118.0], [76.5, 1118.0], [76.6, 1118.0], [76.7, 1119.0], [76.8, 1120.0], [76.9, 1121.0], [77.0, 1121.0], [77.1, 1122.0], [77.2, 1122.0], [77.3, 1123.0], [77.4, 1123.0], [77.5, 1124.0], [77.6, 1124.0], [77.7, 1124.0], [77.8, 1125.0], [77.9, 1126.0], [78.0, 1126.0], [78.1, 1127.0], [78.2, 1127.0], [78.3, 1128.0], [78.4, 1128.0], [78.5, 1128.0], [78.6, 1129.0], [78.7, 1130.0], [78.8, 1130.0], [78.9, 1130.0], [79.0, 1131.0], [79.1, 1131.0], [79.2, 1132.0], [79.3, 1132.0], [79.4, 1133.0], [79.5, 1133.0], [79.6, 1134.0], [79.7, 1134.0], [79.8, 1134.0], [79.9, 1135.0], [80.0, 1135.0], [80.1, 1136.0], [80.2, 1137.0], [80.3, 1137.0], [80.4, 1139.0], [80.5, 1139.0], [80.6, 1140.0], [80.7, 1140.0], [80.8, 1141.0], [80.9, 1142.0], [81.0, 1142.0], [81.1, 1143.0], [81.2, 1144.0], [81.3, 1144.0], [81.4, 1144.0], [81.5, 1145.0], [81.6, 1146.0], [81.7, 1146.0], [81.8, 1147.0], [81.9, 1148.0], [82.0, 1148.0], [82.1, 1149.0], [82.2, 1149.0], [82.3, 1150.0], [82.4, 1150.0], [82.5, 1151.0], [82.6, 1151.0], [82.7, 1152.0], [82.8, 1153.0], [82.9, 1153.0], [83.0, 1154.0], [83.1, 1155.0], [83.2, 1155.0], [83.3, 1155.0], [83.4, 1156.0], [83.5, 1157.0], [83.6, 1157.0], [83.7, 1158.0], [83.8, 1158.0], [83.9, 1158.0], [84.0, 1159.0], [84.1, 1159.0], [84.2, 1160.0], [84.3, 1161.0], [84.4, 1162.0], [84.5, 1163.0], [84.6, 1164.0], [84.7, 1165.0], [84.8, 1166.0], [84.9, 1166.0], [85.0, 1167.0], [85.1, 1168.0], [85.2, 1168.0], [85.3, 1169.0], [85.4, 1169.0], [85.5, 1170.0], [85.6, 1171.0], [85.7, 1171.0], [85.8, 1172.0], [85.9, 1173.0], [86.0, 1173.0], [86.1, 1174.0], [86.2, 1174.0], [86.3, 1175.0], [86.4, 1176.0], [86.5, 1177.0], [86.6, 1179.0], [86.7, 1180.0], [86.8, 1182.0], [86.9, 1183.0], [87.0, 1184.0], [87.1, 1187.0], [87.2, 1188.0], [87.3, 1189.0], [87.4, 1192.0], [87.5, 1195.0], [87.6, 1196.0], [87.7, 1198.0], [87.8, 1200.0], [87.9, 1203.0], [88.0, 1205.0], [88.1, 1208.0], [88.2, 1210.0], [88.3, 1210.0], [88.4, 1213.0], [88.5, 1215.0], [88.6, 1217.0], [88.7, 1218.0], [88.8, 1220.0], [88.9, 1223.0], [89.0, 1225.0], [89.1, 1226.0], [89.2, 1227.0], [89.3, 1228.0], [89.4, 1230.0], [89.5, 1231.0], [89.6, 1232.0], [89.7, 1233.0], [89.8, 1234.0], [89.9, 1235.0], [90.0, 1236.0], [90.1, 1237.0], [90.2, 1238.0], [90.3, 1239.0], [90.4, 1240.0], [90.5, 1240.0], [90.6, 1242.0], [90.7, 1242.0], [90.8, 1243.0], [90.9, 1243.0], [91.0, 1244.0], [91.1, 1244.0], [91.2, 1245.0], [91.3, 1245.0], [91.4, 1247.0], [91.5, 1249.0], [91.6, 1252.0], [91.7, 1253.0], [91.8, 1257.0], [91.9, 1258.0], [92.0, 1261.0], [92.1, 1261.0], [92.2, 1264.0], [92.3, 1266.0], [92.4, 1267.0], [92.5, 1268.0], [92.6, 1271.0], [92.7, 1272.0], [92.8, 1273.0], [92.9, 1275.0], [93.0, 1277.0], [93.1, 1279.0], [93.2, 1282.0], [93.3, 1284.0], [93.4, 1285.0], [93.5, 1287.0], [93.6, 1288.0], [93.7, 1290.0], [93.8, 1293.0], [93.9, 1294.0], [94.0, 1297.0], [94.1, 1299.0], [94.2, 1301.0], [94.3, 1303.0], [94.4, 1305.0], [94.5, 1306.0], [94.6, 1309.0], [94.7, 1314.0], [94.8, 1317.0], [94.9, 1319.0], [95.0, 1323.0], [95.1, 1337.0], [95.2, 1347.0], [95.3, 1357.0], [95.4, 1363.0], [95.5, 1372.0], [95.6, 1375.0], [95.7, 1376.0], [95.8, 1378.0], [95.9, 1382.0], [96.0, 1386.0], [96.1, 1389.0], [96.2, 1392.0], [96.3, 1393.0], [96.4, 1398.0], [96.5, 1402.0], [96.6, 1405.0], [96.7, 1413.0], [96.8, 1418.0], [96.9, 1429.0], [97.0, 1435.0], [97.1, 1439.0], [97.2, 1443.0], [97.3, 1466.0], [97.4, 1477.0], [97.5, 1493.0], [97.6, 1505.0], [97.7, 1533.0], [97.8, 1577.0], [97.9, 1607.0], [98.0, 1650.0], [98.1, 1710.0], [98.2, 1723.0], [98.3, 1774.0], [98.4, 1799.0], [98.5, 1860.0], [98.6, 1885.0], [98.7, 1933.0], [98.8, 2001.0], [98.9, 2043.0], [99.0, 2082.0], [99.1, 2118.0], [99.2, 2166.0], [99.3, 2242.0], [99.4, 2384.0], [99.5, 2440.0], [99.6, 2475.0], [99.7, 2500.0], [99.8, 2537.0], [99.9, 2568.0], [100.0, 2808.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1370.0, "series": [{"data": [[0.0, 9.0], [600.0, 149.0], [700.0, 514.0], [800.0, 869.0], [900.0, 1066.0], [1000.0, 1370.0], [1100.0, 849.0], [1200.0, 368.0], [1300.0, 134.0], [1400.0, 64.0], [1500.0, 16.0], [100.0, 22.0], [1600.0, 14.0], [1700.0, 19.0], [1800.0, 11.0], [1900.0, 11.0], [2000.0, 14.0], [2100.0, 12.0], [2200.0, 6.0], [2300.0, 4.0], [2400.0, 16.0], [2500.0, 17.0], [2800.0, 1.0], [200.0, 32.0], [300.0, 35.0], [400.0, 48.0], [500.0, 117.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 140.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5501.0, "series": [{"data": [[0.0, 146.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5501.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 140.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 24.37549407114626, "minX": 1.79683386E12, "maxY": 49.74707031250001, "series": [{"data": [[1.79683392E12, 49.74707031250001], [1.79683398E12, 49.50243704305444], [1.79683386E12, 24.37549407114626]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683398E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 200.16666666666669, "minX": 1.0, "maxY": 1411.0, "series": [{"data": [[2.0, 1405.0], [3.0, 1411.0], [4.0, 1302.0], [5.0, 1309.0], [6.0, 1309.0], [7.0, 1305.0], [8.0, 1305.0], [9.0, 1291.0], [10.0, 1287.0], [11.0, 1298.0], [12.0, 1016.0833333333335], [13.0, 200.16666666666669], [14.0, 260.75], [15.0, 330.9], [16.0, 469.85714285714283], [17.0, 562.3333333333334], [18.0, 489.1818181818182], [19.0, 445.31249999999994], [20.0, 394.1818181818182], [21.0, 419.7692307692307], [22.0, 379.0], [23.0, 485.1111111111111], [24.0, 660.0], [25.0, 724.0000000000001], [26.0, 697.6], [27.0, 580.0], [28.0, 545.4615384615385], [29.0, 722.875], [30.0, 835.3333333333334], [31.0, 697.6923076923077], [32.0, 737.0666666666666], [33.0, 567.0], [34.0, 594.3846153846155], [35.0, 637.4000000000001], [36.0, 581.8571428571428], [37.0, 855.2], [38.0, 792.0999999999999], [39.0, 811.6363636363636], [40.0, 812.4], [41.0, 704.5999999999999], [42.0, 614.0], [43.0, 711.5714285714286], [44.0, 805.4285714285714], [45.0, 734.7647058823529], [46.0, 737.1666666666666], [47.0, 741.25], [48.0, 848.6363636363636], [49.0, 1046.0], [50.0, 1026.4398286140072], [1.0, 1393.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.53378261620886, 998.253844824606]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 737.9166666666666, "minX": 1.79683386E12, "maxY": 419331.38333333336, "series": [{"data": [[1.79683392E12, 419331.38333333336], [1.79683398E12, 336063.61666666664], [1.79683386E12, 34532.88333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683392E12, 8960.0], [1.79683398E12, 7180.833333333333], [1.79683386E12, 737.9166666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683398E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 487.9802371541502, "minX": 1.79683386E12, "maxY": 1088.0511779041447, "series": [{"data": [[1.79683392E12, 968.3118489583343], [1.79683398E12, 1088.0511779041447], [1.79683386E12, 487.9802371541502]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683398E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 487.7826086956522, "minX": 1.79683386E12, "maxY": 1088.0251827782274, "series": [{"data": [[1.79683392E12, 968.2809244791665], [1.79683398E12, 1088.0251827782274], [1.79683386E12, 487.7826086956522]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683398E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 13.95182291666668, "minX": 1.79683386E12, "maxY": 59.18181818181821, "series": [{"data": [[1.79683392E12, 13.95182291666668], [1.79683398E12, 15.169374492282676], [1.79683386E12, 59.18181818181821]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683398E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 33.0, "minX": 1.79683386E12, "maxY": 2808.0, "series": [{"data": [[1.79683392E12, 2537.0], [1.79683398E12, 2808.0], [1.79683386E12, 1457.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683392E12, 1157.0], [1.79683398E12, 1301.7000000000003], [1.79683386E12, 710.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683392E12, 1467.27], [1.79683398E12, 2458.699999999999], [1.79683386E12, 1392.68]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683392E12, 1244.35], [1.79683398E12, 1474.3999999999996], [1.79683386E12, 1244.4999999999993]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683392E12, 484.0], [1.79683398E12, 656.0], [1.79683386E12, 33.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683392E12, 965.0], [1.79683398E12, 1043.0], [1.79683386E12, 472.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683398E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 685.0, "minX": 10.0, "maxY": 2440.0, "series": [{"data": [[32.0, 1426.0], [34.0, 1032.0], [35.0, 2440.0], [36.0, 992.5], [37.0, 1221.0], [38.0, 1277.5], [39.0, 1242.0], [41.0, 1105.0], [40.0, 1094.0], [43.0, 1097.0], [42.0, 1069.0], [44.0, 980.0], [45.0, 1064.0], [46.0, 1023.5], [47.0, 1044.0], [48.0, 1055.0], [49.0, 1032.0], [51.0, 987.5], [50.0, 1037.0], [52.0, 889.0], [53.0, 897.0], [54.0, 921.5], [55.0, 987.0], [56.0, 1027.0], [57.0, 898.0], [59.0, 759.5], [58.0, 863.5], [60.0, 889.0], [61.0, 842.0], [63.0, 696.0], [65.0, 838.0], [74.0, 800.0], [78.0, 685.0], [77.0, 740.0], [10.0, 1626.5], [23.0, 1639.0], [31.0, 1234.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 78.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 685.0, "minX": 10.0, "maxY": 2440.0, "series": [{"data": [[32.0, 1426.0], [34.0, 1032.0], [35.0, 2440.0], [36.0, 992.5], [37.0, 1221.0], [38.0, 1277.5], [39.0, 1242.0], [41.0, 1105.0], [40.0, 1094.0], [43.0, 1097.0], [42.0, 1069.0], [44.0, 980.0], [45.0, 1064.0], [46.0, 1023.5], [47.0, 1043.0], [48.0, 1055.0], [49.0, 1032.0], [51.0, 987.5], [50.0, 1037.0], [52.0, 889.0], [53.0, 897.0], [54.0, 921.5], [55.0, 987.0], [56.0, 1027.0], [57.0, 898.0], [59.0, 759.5], [58.0, 863.5], [60.0, 889.0], [61.0, 842.0], [63.0, 696.0], [65.0, 838.0], [74.0, 800.0], [78.0, 685.0], [77.0, 740.0], [10.0, 1626.5], [23.0, 1639.0], [31.0, 1234.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 78.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 4.85, "minX": 1.79683386E12, "maxY": 51.4, "series": [{"data": [[1.79683392E12, 51.4], [1.79683398E12, 40.2], [1.79683386E12, 4.85]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683398E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 4.216666666666667, "minX": 1.79683386E12, "maxY": 51.2, "series": [{"data": [[1.79683392E12, 51.2], [1.79683398E12, 41.03333333333333], [1.79683386E12, 4.216666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683398E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 4.216666666666667, "minX": 1.79683386E12, "maxY": 51.2, "series": [{"data": [[1.79683392E12, 51.2], [1.79683398E12, 41.03333333333333], [1.79683386E12, 4.216666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683398E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 4.216666666666667, "minX": 1.79683386E12, "maxY": 51.2, "series": [{"data": [[1.79683392E12, 51.2], [1.79683398E12, 41.03333333333333], [1.79683386E12, 4.216666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683398E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

