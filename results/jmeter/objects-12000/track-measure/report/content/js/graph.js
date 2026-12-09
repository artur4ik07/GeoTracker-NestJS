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
        data: {"result": {"minY": 35.0, "minX": 0.0, "maxY": 2868.0, "series": [{"data": [[0.0, 35.0], [0.1, 70.0], [0.2, 98.0], [0.3, 105.0], [0.4, 137.0], [0.5, 147.0], [0.6, 157.0], [0.7, 170.0], [0.8, 187.0], [0.9, 194.0], [1.0, 199.0], [1.1, 208.0], [1.2, 222.0], [1.3, 233.0], [1.4, 245.0], [1.5, 263.0], [1.6, 280.0], [1.7, 290.0], [1.8, 303.0], [1.9, 317.0], [2.0, 335.0], [2.1, 351.0], [2.2, 362.0], [2.3, 374.0], [2.4, 382.0], [2.5, 389.0], [2.6, 403.0], [2.7, 411.0], [2.8, 421.0], [2.9, 426.0], [3.0, 438.0], [3.1, 449.0], [3.2, 460.0], [3.3, 475.0], [3.4, 482.0], [3.5, 487.0], [3.6, 490.0], [3.7, 501.0], [3.8, 505.0], [3.9, 530.0], [4.0, 571.0], [4.1, 581.0], [4.2, 586.0], [4.3, 592.0], [4.4, 596.0], [4.5, 601.0], [4.6, 604.0], [4.7, 606.0], [4.8, 610.0], [4.9, 613.0], [5.0, 615.0], [5.1, 618.0], [5.2, 621.0], [5.3, 623.0], [5.4, 625.0], [5.5, 626.0], [5.6, 628.0], [5.7, 629.0], [5.8, 631.0], [5.9, 632.0], [6.0, 634.0], [6.1, 635.0], [6.2, 637.0], [6.3, 637.0], [6.4, 639.0], [6.5, 640.0], [6.6, 641.0], [6.7, 643.0], [6.8, 646.0], [6.9, 647.0], [7.0, 648.0], [7.1, 649.0], [7.2, 650.0], [7.3, 651.0], [7.4, 651.0], [7.5, 652.0], [7.6, 653.0], [7.7, 654.0], [7.8, 654.0], [7.9, 655.0], [8.0, 656.0], [8.1, 656.0], [8.2, 657.0], [8.3, 658.0], [8.4, 658.0], [8.5, 659.0], [8.6, 660.0], [8.7, 661.0], [8.8, 661.0], [8.9, 662.0], [9.0, 662.0], [9.1, 663.0], [9.2, 664.0], [9.3, 664.0], [9.4, 665.0], [9.5, 665.0], [9.6, 666.0], [9.7, 666.0], [9.8, 667.0], [9.9, 668.0], [10.0, 669.0], [10.1, 670.0], [10.2, 671.0], [10.3, 672.0], [10.4, 673.0], [10.5, 674.0], [10.6, 674.0], [10.7, 675.0], [10.8, 676.0], [10.9, 676.0], [11.0, 677.0], [11.1, 678.0], [11.2, 678.0], [11.3, 679.0], [11.4, 680.0], [11.5, 681.0], [11.6, 681.0], [11.7, 682.0], [11.8, 682.0], [11.9, 684.0], [12.0, 685.0], [12.1, 685.0], [12.2, 686.0], [12.3, 687.0], [12.4, 687.0], [12.5, 688.0], [12.6, 690.0], [12.7, 691.0], [12.8, 692.0], [12.9, 692.0], [13.0, 693.0], [13.1, 694.0], [13.2, 695.0], [13.3, 695.0], [13.4, 697.0], [13.5, 697.0], [13.6, 698.0], [13.7, 699.0], [13.8, 699.0], [13.9, 701.0], [14.0, 702.0], [14.1, 703.0], [14.2, 705.0], [14.3, 705.0], [14.4, 706.0], [14.5, 706.0], [14.6, 708.0], [14.7, 709.0], [14.8, 709.0], [14.9, 710.0], [15.0, 710.0], [15.1, 710.0], [15.2, 711.0], [15.3, 711.0], [15.4, 712.0], [15.5, 713.0], [15.6, 713.0], [15.7, 714.0], [15.8, 714.0], [15.9, 715.0], [16.0, 716.0], [16.1, 716.0], [16.2, 717.0], [16.3, 718.0], [16.4, 718.0], [16.5, 719.0], [16.6, 720.0], [16.7, 721.0], [16.8, 721.0], [16.9, 722.0], [17.0, 723.0], [17.1, 724.0], [17.2, 725.0], [17.3, 725.0], [17.4, 726.0], [17.5, 727.0], [17.6, 728.0], [17.7, 729.0], [17.8, 730.0], [17.9, 731.0], [18.0, 731.0], [18.1, 732.0], [18.2, 734.0], [18.3, 735.0], [18.4, 737.0], [18.5, 738.0], [18.6, 741.0], [18.7, 743.0], [18.8, 744.0], [18.9, 744.0], [19.0, 746.0], [19.1, 748.0], [19.2, 750.0], [19.3, 752.0], [19.4, 753.0], [19.5, 754.0], [19.6, 755.0], [19.7, 756.0], [19.8, 757.0], [19.9, 758.0], [20.0, 759.0], [20.1, 759.0], [20.2, 761.0], [20.3, 762.0], [20.4, 763.0], [20.5, 764.0], [20.6, 764.0], [20.7, 765.0], [20.8, 767.0], [20.9, 768.0], [21.0, 769.0], [21.1, 771.0], [21.2, 771.0], [21.3, 772.0], [21.4, 773.0], [21.5, 775.0], [21.6, 776.0], [21.7, 778.0], [21.8, 778.0], [21.9, 779.0], [22.0, 780.0], [22.1, 781.0], [22.2, 782.0], [22.3, 783.0], [22.4, 784.0], [22.5, 786.0], [22.6, 786.0], [22.7, 787.0], [22.8, 788.0], [22.9, 789.0], [23.0, 790.0], [23.1, 791.0], [23.2, 792.0], [23.3, 792.0], [23.4, 793.0], [23.5, 793.0], [23.6, 794.0], [23.7, 795.0], [23.8, 796.0], [23.9, 797.0], [24.0, 798.0], [24.1, 798.0], [24.2, 799.0], [24.3, 800.0], [24.4, 801.0], [24.5, 802.0], [24.6, 803.0], [24.7, 803.0], [24.8, 804.0], [24.9, 805.0], [25.0, 806.0], [25.1, 807.0], [25.2, 808.0], [25.3, 808.0], [25.4, 810.0], [25.5, 810.0], [25.6, 811.0], [25.7, 814.0], [25.8, 815.0], [25.9, 816.0], [26.0, 817.0], [26.1, 817.0], [26.2, 818.0], [26.3, 818.0], [26.4, 819.0], [26.5, 820.0], [26.6, 820.0], [26.7, 821.0], [26.8, 821.0], [26.9, 822.0], [27.0, 822.0], [27.1, 823.0], [27.2, 824.0], [27.3, 825.0], [27.4, 826.0], [27.5, 827.0], [27.6, 827.0], [27.7, 828.0], [27.8, 829.0], [27.9, 829.0], [28.0, 830.0], [28.1, 830.0], [28.2, 831.0], [28.3, 831.0], [28.4, 833.0], [28.5, 833.0], [28.6, 834.0], [28.7, 835.0], [28.8, 835.0], [28.9, 836.0], [29.0, 836.0], [29.1, 837.0], [29.2, 837.0], [29.3, 838.0], [29.4, 839.0], [29.5, 839.0], [29.6, 839.0], [29.7, 840.0], [29.8, 840.0], [29.9, 841.0], [30.0, 842.0], [30.1, 843.0], [30.2, 844.0], [30.3, 844.0], [30.4, 845.0], [30.5, 845.0], [30.6, 846.0], [30.7, 846.0], [30.8, 848.0], [30.9, 848.0], [31.0, 848.0], [31.1, 849.0], [31.2, 850.0], [31.3, 850.0], [31.4, 851.0], [31.5, 851.0], [31.6, 852.0], [31.7, 852.0], [31.8, 853.0], [31.9, 853.0], [32.0, 854.0], [32.1, 854.0], [32.2, 855.0], [32.3, 855.0], [32.4, 856.0], [32.5, 857.0], [32.6, 858.0], [32.7, 858.0], [32.8, 858.0], [32.9, 859.0], [33.0, 859.0], [33.1, 860.0], [33.2, 860.0], [33.3, 861.0], [33.4, 862.0], [33.5, 862.0], [33.6, 863.0], [33.7, 864.0], [33.8, 864.0], [33.9, 865.0], [34.0, 865.0], [34.1, 866.0], [34.2, 867.0], [34.3, 867.0], [34.4, 868.0], [34.5, 868.0], [34.6, 869.0], [34.7, 869.0], [34.8, 870.0], [34.9, 870.0], [35.0, 871.0], [35.1, 872.0], [35.2, 872.0], [35.3, 872.0], [35.4, 873.0], [35.5, 873.0], [35.6, 873.0], [35.7, 874.0], [35.8, 874.0], [35.9, 875.0], [36.0, 876.0], [36.1, 876.0], [36.2, 877.0], [36.3, 877.0], [36.4, 878.0], [36.5, 878.0], [36.6, 879.0], [36.7, 879.0], [36.8, 880.0], [36.9, 880.0], [37.0, 881.0], [37.1, 882.0], [37.2, 882.0], [37.3, 883.0], [37.4, 883.0], [37.5, 884.0], [37.6, 884.0], [37.7, 885.0], [37.8, 885.0], [37.9, 886.0], [38.0, 886.0], [38.1, 886.0], [38.2, 887.0], [38.3, 887.0], [38.4, 888.0], [38.5, 888.0], [38.6, 889.0], [38.7, 889.0], [38.8, 889.0], [38.9, 890.0], [39.0, 891.0], [39.1, 891.0], [39.2, 891.0], [39.3, 892.0], [39.4, 893.0], [39.5, 893.0], [39.6, 894.0], [39.7, 894.0], [39.8, 895.0], [39.9, 895.0], [40.0, 896.0], [40.1, 896.0], [40.2, 897.0], [40.3, 897.0], [40.4, 898.0], [40.5, 899.0], [40.6, 899.0], [40.7, 900.0], [40.8, 900.0], [40.9, 901.0], [41.0, 901.0], [41.1, 902.0], [41.2, 902.0], [41.3, 903.0], [41.4, 904.0], [41.5, 905.0], [41.6, 905.0], [41.7, 906.0], [41.8, 906.0], [41.9, 907.0], [42.0, 907.0], [42.1, 908.0], [42.2, 908.0], [42.3, 908.0], [42.4, 909.0], [42.5, 910.0], [42.6, 911.0], [42.7, 911.0], [42.8, 912.0], [42.9, 913.0], [43.0, 913.0], [43.1, 914.0], [43.2, 915.0], [43.3, 915.0], [43.4, 916.0], [43.5, 916.0], [43.6, 917.0], [43.7, 918.0], [43.8, 919.0], [43.9, 919.0], [44.0, 919.0], [44.1, 920.0], [44.2, 920.0], [44.3, 921.0], [44.4, 922.0], [44.5, 922.0], [44.6, 923.0], [44.7, 924.0], [44.8, 925.0], [44.9, 925.0], [45.0, 926.0], [45.1, 926.0], [45.2, 927.0], [45.3, 927.0], [45.4, 927.0], [45.5, 928.0], [45.6, 928.0], [45.7, 929.0], [45.8, 929.0], [45.9, 930.0], [46.0, 930.0], [46.1, 930.0], [46.2, 931.0], [46.3, 931.0], [46.4, 932.0], [46.5, 932.0], [46.6, 932.0], [46.7, 933.0], [46.8, 933.0], [46.9, 934.0], [47.0, 934.0], [47.1, 934.0], [47.2, 934.0], [47.3, 935.0], [47.4, 935.0], [47.5, 936.0], [47.6, 936.0], [47.7, 936.0], [47.8, 936.0], [47.9, 937.0], [48.0, 937.0], [48.1, 938.0], [48.2, 938.0], [48.3, 938.0], [48.4, 938.0], [48.5, 939.0], [48.6, 939.0], [48.7, 940.0], [48.8, 940.0], [48.9, 941.0], [49.0, 941.0], [49.1, 942.0], [49.2, 942.0], [49.3, 943.0], [49.4, 943.0], [49.5, 943.0], [49.6, 944.0], [49.7, 944.0], [49.8, 944.0], [49.9, 945.0], [50.0, 945.0], [50.1, 945.0], [50.2, 946.0], [50.3, 946.0], [50.4, 946.0], [50.5, 947.0], [50.6, 947.0], [50.7, 948.0], [50.8, 948.0], [50.9, 948.0], [51.0, 948.0], [51.1, 949.0], [51.2, 949.0], [51.3, 949.0], [51.4, 950.0], [51.5, 950.0], [51.6, 951.0], [51.7, 951.0], [51.8, 951.0], [51.9, 951.0], [52.0, 952.0], [52.1, 952.0], [52.2, 952.0], [52.3, 953.0], [52.4, 953.0], [52.5, 954.0], [52.6, 954.0], [52.7, 955.0], [52.8, 955.0], [52.9, 955.0], [53.0, 955.0], [53.1, 956.0], [53.2, 957.0], [53.3, 957.0], [53.4, 957.0], [53.5, 958.0], [53.6, 958.0], [53.7, 959.0], [53.8, 959.0], [53.9, 960.0], [54.0, 960.0], [54.1, 960.0], [54.2, 961.0], [54.3, 961.0], [54.4, 961.0], [54.5, 962.0], [54.6, 962.0], [54.7, 963.0], [54.8, 963.0], [54.9, 963.0], [55.0, 964.0], [55.1, 964.0], [55.2, 964.0], [55.3, 965.0], [55.4, 965.0], [55.5, 965.0], [55.6, 966.0], [55.7, 966.0], [55.8, 966.0], [55.9, 967.0], [56.0, 967.0], [56.1, 968.0], [56.2, 968.0], [56.3, 968.0], [56.4, 969.0], [56.5, 969.0], [56.6, 969.0], [56.7, 969.0], [56.8, 970.0], [56.9, 970.0], [57.0, 970.0], [57.1, 971.0], [57.2, 971.0], [57.3, 972.0], [57.4, 972.0], [57.5, 973.0], [57.6, 973.0], [57.7, 973.0], [57.8, 974.0], [57.9, 974.0], [58.0, 974.0], [58.1, 975.0], [58.2, 975.0], [58.3, 976.0], [58.4, 976.0], [58.5, 976.0], [58.6, 977.0], [58.7, 978.0], [58.8, 978.0], [58.9, 979.0], [59.0, 979.0], [59.1, 980.0], [59.2, 980.0], [59.3, 980.0], [59.4, 981.0], [59.5, 981.0], [59.6, 982.0], [59.7, 982.0], [59.8, 983.0], [59.9, 983.0], [60.0, 984.0], [60.1, 984.0], [60.2, 984.0], [60.3, 985.0], [60.4, 985.0], [60.5, 986.0], [60.6, 986.0], [60.7, 987.0], [60.8, 987.0], [60.9, 987.0], [61.0, 988.0], [61.1, 988.0], [61.2, 989.0], [61.3, 989.0], [61.4, 989.0], [61.5, 990.0], [61.6, 990.0], [61.7, 991.0], [61.8, 992.0], [61.9, 992.0], [62.0, 993.0], [62.1, 993.0], [62.2, 993.0], [62.3, 993.0], [62.4, 994.0], [62.5, 994.0], [62.6, 995.0], [62.7, 995.0], [62.8, 995.0], [62.9, 996.0], [63.0, 996.0], [63.1, 997.0], [63.2, 997.0], [63.3, 998.0], [63.4, 998.0], [63.5, 999.0], [63.6, 999.0], [63.7, 999.0], [63.8, 1000.0], [63.9, 1000.0], [64.0, 1001.0], [64.1, 1001.0], [64.2, 1002.0], [64.3, 1002.0], [64.4, 1002.0], [64.5, 1003.0], [64.6, 1003.0], [64.7, 1004.0], [64.8, 1004.0], [64.9, 1005.0], [65.0, 1005.0], [65.1, 1005.0], [65.2, 1006.0], [65.3, 1006.0], [65.4, 1007.0], [65.5, 1007.0], [65.6, 1008.0], [65.7, 1008.0], [65.8, 1009.0], [65.9, 1010.0], [66.0, 1010.0], [66.1, 1011.0], [66.2, 1012.0], [66.3, 1012.0], [66.4, 1013.0], [66.5, 1013.0], [66.6, 1013.0], [66.7, 1014.0], [66.8, 1014.0], [66.9, 1015.0], [67.0, 1015.0], [67.1, 1016.0], [67.2, 1017.0], [67.3, 1017.0], [67.4, 1017.0], [67.5, 1018.0], [67.6, 1018.0], [67.7, 1019.0], [67.8, 1019.0], [67.9, 1020.0], [68.0, 1020.0], [68.1, 1021.0], [68.2, 1022.0], [68.3, 1022.0], [68.4, 1023.0], [68.5, 1023.0], [68.6, 1024.0], [68.7, 1024.0], [68.8, 1025.0], [68.9, 1026.0], [69.0, 1026.0], [69.1, 1027.0], [69.2, 1027.0], [69.3, 1028.0], [69.4, 1028.0], [69.5, 1029.0], [69.6, 1029.0], [69.7, 1029.0], [69.8, 1030.0], [69.9, 1030.0], [70.0, 1031.0], [70.1, 1031.0], [70.2, 1032.0], [70.3, 1032.0], [70.4, 1033.0], [70.5, 1033.0], [70.6, 1033.0], [70.7, 1034.0], [70.8, 1034.0], [70.9, 1034.0], [71.0, 1035.0], [71.1, 1035.0], [71.2, 1035.0], [71.3, 1036.0], [71.4, 1036.0], [71.5, 1037.0], [71.6, 1037.0], [71.7, 1038.0], [71.8, 1038.0], [71.9, 1038.0], [72.0, 1039.0], [72.1, 1039.0], [72.2, 1039.0], [72.3, 1040.0], [72.4, 1040.0], [72.5, 1041.0], [72.6, 1041.0], [72.7, 1042.0], [72.8, 1042.0], [72.9, 1043.0], [73.0, 1043.0], [73.1, 1043.0], [73.2, 1044.0], [73.3, 1044.0], [73.4, 1045.0], [73.5, 1045.0], [73.6, 1045.0], [73.7, 1046.0], [73.8, 1047.0], [73.9, 1047.0], [74.0, 1047.0], [74.1, 1048.0], [74.2, 1048.0], [74.3, 1049.0], [74.4, 1049.0], [74.5, 1050.0], [74.6, 1050.0], [74.7, 1051.0], [74.8, 1051.0], [74.9, 1052.0], [75.0, 1053.0], [75.1, 1053.0], [75.2, 1054.0], [75.3, 1054.0], [75.4, 1055.0], [75.5, 1056.0], [75.6, 1056.0], [75.7, 1057.0], [75.8, 1058.0], [75.9, 1058.0], [76.0, 1059.0], [76.1, 1059.0], [76.2, 1060.0], [76.3, 1060.0], [76.4, 1061.0], [76.5, 1061.0], [76.6, 1062.0], [76.7, 1062.0], [76.8, 1063.0], [76.9, 1064.0], [77.0, 1064.0], [77.1, 1065.0], [77.2, 1065.0], [77.3, 1065.0], [77.4, 1066.0], [77.5, 1067.0], [77.6, 1067.0], [77.7, 1068.0], [77.8, 1068.0], [77.9, 1069.0], [78.0, 1069.0], [78.1, 1069.0], [78.2, 1070.0], [78.3, 1070.0], [78.4, 1071.0], [78.5, 1071.0], [78.6, 1072.0], [78.7, 1072.0], [78.8, 1072.0], [78.9, 1073.0], [79.0, 1074.0], [79.1, 1074.0], [79.2, 1075.0], [79.3, 1076.0], [79.4, 1076.0], [79.5, 1077.0], [79.6, 1077.0], [79.7, 1078.0], [79.8, 1078.0], [79.9, 1079.0], [80.0, 1080.0], [80.1, 1080.0], [80.2, 1080.0], [80.3, 1081.0], [80.4, 1082.0], [80.5, 1082.0], [80.6, 1083.0], [80.7, 1083.0], [80.8, 1084.0], [80.9, 1084.0], [81.0, 1085.0], [81.1, 1085.0], [81.2, 1086.0], [81.3, 1086.0], [81.4, 1087.0], [81.5, 1088.0], [81.6, 1088.0], [81.7, 1089.0], [81.8, 1090.0], [81.9, 1090.0], [82.0, 1091.0], [82.1, 1091.0], [82.2, 1092.0], [82.3, 1093.0], [82.4, 1094.0], [82.5, 1095.0], [82.6, 1096.0], [82.7, 1097.0], [82.8, 1097.0], [82.9, 1098.0], [83.0, 1098.0], [83.1, 1099.0], [83.2, 1100.0], [83.3, 1100.0], [83.4, 1101.0], [83.5, 1102.0], [83.6, 1102.0], [83.7, 1103.0], [83.8, 1104.0], [83.9, 1104.0], [84.0, 1104.0], [84.1, 1105.0], [84.2, 1105.0], [84.3, 1106.0], [84.4, 1107.0], [84.5, 1107.0], [84.6, 1108.0], [84.7, 1108.0], [84.8, 1109.0], [84.9, 1110.0], [85.0, 1110.0], [85.1, 1111.0], [85.2, 1112.0], [85.3, 1112.0], [85.4, 1113.0], [85.5, 1113.0], [85.6, 1114.0], [85.7, 1115.0], [85.8, 1115.0], [85.9, 1116.0], [86.0, 1116.0], [86.1, 1117.0], [86.2, 1117.0], [86.3, 1118.0], [86.4, 1118.0], [86.5, 1119.0], [86.6, 1119.0], [86.7, 1120.0], [86.8, 1120.0], [86.9, 1121.0], [87.0, 1121.0], [87.1, 1122.0], [87.2, 1122.0], [87.3, 1123.0], [87.4, 1123.0], [87.5, 1124.0], [87.6, 1124.0], [87.7, 1124.0], [87.8, 1125.0], [87.9, 1125.0], [88.0, 1125.0], [88.1, 1126.0], [88.2, 1126.0], [88.3, 1126.0], [88.4, 1127.0], [88.5, 1127.0], [88.6, 1128.0], [88.7, 1128.0], [88.8, 1128.0], [88.9, 1129.0], [89.0, 1130.0], [89.1, 1130.0], [89.2, 1131.0], [89.3, 1132.0], [89.4, 1132.0], [89.5, 1133.0], [89.6, 1133.0], [89.7, 1134.0], [89.8, 1134.0], [89.9, 1135.0], [90.0, 1135.0], [90.1, 1136.0], [90.2, 1137.0], [90.3, 1137.0], [90.4, 1138.0], [90.5, 1139.0], [90.6, 1139.0], [90.7, 1140.0], [90.8, 1141.0], [90.9, 1142.0], [91.0, 1143.0], [91.1, 1143.0], [91.2, 1144.0], [91.3, 1144.0], [91.4, 1145.0], [91.5, 1146.0], [91.6, 1146.0], [91.7, 1147.0], [91.8, 1148.0], [91.9, 1148.0], [92.0, 1149.0], [92.1, 1149.0], [92.2, 1150.0], [92.3, 1150.0], [92.4, 1151.0], [92.5, 1153.0], [92.6, 1154.0], [92.7, 1155.0], [92.8, 1156.0], [92.9, 1156.0], [93.0, 1157.0], [93.1, 1158.0], [93.2, 1160.0], [93.3, 1161.0], [93.4, 1161.0], [93.5, 1162.0], [93.6, 1163.0], [93.7, 1165.0], [93.8, 1166.0], [93.9, 1168.0], [94.0, 1169.0], [94.1, 1171.0], [94.2, 1171.0], [94.3, 1172.0], [94.4, 1174.0], [94.5, 1175.0], [94.6, 1177.0], [94.7, 1178.0], [94.8, 1179.0], [94.9, 1181.0], [95.0, 1182.0], [95.1, 1183.0], [95.2, 1184.0], [95.3, 1185.0], [95.4, 1185.0], [95.5, 1186.0], [95.6, 1189.0], [95.7, 1190.0], [95.8, 1191.0], [95.9, 1192.0], [96.0, 1193.0], [96.1, 1194.0], [96.2, 1196.0], [96.3, 1198.0], [96.4, 1202.0], [96.5, 1204.0], [96.6, 1208.0], [96.7, 1211.0], [96.8, 1214.0], [96.9, 1217.0], [97.0, 1220.0], [97.1, 1224.0], [97.2, 1231.0], [97.3, 1243.0], [97.4, 1252.0], [97.5, 1259.0], [97.6, 1264.0], [97.7, 1269.0], [97.8, 1279.0], [97.9, 1286.0], [98.0, 1292.0], [98.1, 1306.0], [98.2, 1313.0], [98.3, 1316.0], [98.4, 1319.0], [98.5, 1325.0], [98.6, 1347.0], [98.7, 1352.0], [98.8, 1371.0], [98.9, 1395.0], [99.0, 1515.0], [99.1, 1564.0], [99.2, 1603.0], [99.3, 1650.0], [99.4, 1747.0], [99.5, 1829.0], [99.6, 1895.0], [99.7, 2023.0], [99.8, 2141.0], [99.9, 2548.0], [100.0, 2868.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1446.0, "series": [{"data": [[0.0, 15.0], [600.0, 584.0], [700.0, 652.0], [800.0, 1025.0], [900.0, 1446.0], [1000.0, 1215.0], [1100.0, 822.0], [1200.0, 107.0], [1300.0, 56.0], [1400.0, 2.0], [1500.0, 10.0], [100.0, 49.0], [1600.0, 13.0], [1700.0, 9.0], [1800.0, 7.0], [1900.0, 4.0], [2000.0, 7.0], [2100.0, 3.0], [2300.0, 2.0], [2400.0, 2.0], [2500.0, 1.0], [2600.0, 3.0], [2800.0, 1.0], [2700.0, 2.0], [200.0, 47.0], [300.0, 48.0], [400.0, 71.0], [500.0, 49.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 64.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5957.0, "series": [{"data": [[0.0, 231.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5957.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 64.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 24.30838323353295, "minX": 1.79683938E12, "maxY": 49.9587628865979, "series": [{"data": [[1.79683938E12, 24.30838323353295], [1.7968395E12, 49.54913507545085], [1.79683944E12, 49.9587628865979]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968395E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 121.05882352941177, "minX": 1.0, "maxY": 1324.142857142857, "series": [{"data": [[2.0, 853.0], [3.0, 853.0], [4.0, 788.0], [5.0, 778.0], [6.0, 766.0], [7.0, 783.0], [8.0, 548.5555555555555], [9.0, 121.05882352941177], [10.0, 225.44444444444446], [11.0, 334.8571428571429], [12.0, 287.4], [13.0, 216.125], [14.0, 297.5], [15.0, 417.66666666666663], [16.0, 406.66666666666663], [17.0, 431.85714285714283], [18.0, 429.8888888888889], [19.0, 420.40000000000003], [20.0, 276.47058823529414], [21.0, 300.5454545454545], [22.0, 320.125], [23.0, 363.55555555555554], [24.0, 460.1111111111111], [25.0, 485.40000000000003], [26.0, 439.4], [27.0, 583.1999999999999], [28.0, 692.6666666666667], [29.0, 490.91666666666663], [30.0, 593.2857142857143], [31.0, 690.5714285714286], [32.0, 764.1111111111111], [33.0, 738.6874999999999], [34.0, 542.5714285714286], [35.0, 551.8461538461538], [36.0, 525.875], [37.0, 818.0], [38.0, 962.25], [39.0, 992.75], [40.0, 1157.5714285714287], [41.0, 1215.1111111111109], [42.0, 1205.4285714285713], [43.0, 1324.142857142857], [44.0, 1034.3333333333333], [45.0, 1152.0], [46.0, 1080.7142857142858], [47.0, 1159.4166666666665], [48.0, 1043.1666666666665], [49.0, 1272.6666666666667], [50.0, 946.0001715560134], [1.0, 855.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.410428662827854, 922.0910108765175]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 974.1666666666666, "minX": 1.79683938E12, "maxY": 436869.88333333336, "series": [{"data": [[1.79683938E12, 45581.71666666667], [1.7968395E12, 370815.11666666664], [1.79683944E12, 436869.88333333336]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683938E12, 974.1666666666666], [1.7968395E12, 7924.583333333333], [1.79683944E12, 9336.25]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968395E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 493.29940119760505, "minX": 1.79683938E12, "maxY": 958.9764446080231, "series": [{"data": [[1.79683938E12, 493.29940119760505], [1.7968395E12, 958.9764446080231], [1.79683944E12, 935.5238987816302]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968395E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 493.185628742515, "minX": 1.79683938E12, "maxY": 958.9665071770322, "series": [{"data": [[1.79683938E12, 493.185628742515], [1.7968395E12, 958.9665071770322], [1.79683944E12, 935.4920337394577]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968395E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 5.7280088332720025, "minX": 1.79683938E12, "maxY": 44.404191616766525, "series": [{"data": [[1.79683938E12, 44.404191616766525], [1.7968395E12, 5.7280088332720025], [1.79683944E12, 18.1059044048735]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968395E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 35.0, "minX": 1.79683938E12, "maxY": 2868.0, "series": [{"data": [[1.79683938E12, 2033.0], [1.7968395E12, 1967.0], [1.79683944E12, 2868.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683938E12, 1096.5], [1.7968395E12, 1130.0], [1.79683944E12, 1141.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683938E12, 1701.4499999999966], [1.7968395E12, 1351.0], [1.79683944E12, 1737.3000000000006]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683938E12, 1260.5], [1.7968395E12, 1193.1], [1.79683944E12, 1173.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683938E12, 35.0], [1.7968395E12, 564.0], [1.79683944E12, 566.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683938E12, 410.5], [1.7968395E12, 968.0], [1.79683944E12, 933.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968395E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 99.0, "minX": 3.0, "maxY": 1218.0, "series": [{"data": [[32.0, 1218.0], [35.0, 1144.0], [38.0, 1069.5], [39.0, 1129.0], [41.0, 986.5], [40.0, 1102.0], [43.0, 1034.0], [42.0, 1127.5], [44.0, 1065.5], [45.0, 1047.0], [46.0, 1050.0], [47.0, 1101.0], [48.0, 1043.0], [49.0, 989.0], [3.0, 853.0], [51.0, 961.0], [50.0, 946.0], [52.0, 912.5], [53.0, 977.0], [54.0, 800.0], [55.0, 931.0], [56.0, 733.5], [57.0, 900.0], [58.0, 935.5], [59.0, 851.0], [60.0, 923.5], [61.0, 844.0], [63.0, 839.0], [62.0, 895.0], [67.0, 954.5], [65.0, 830.5], [64.0, 994.0], [69.0, 723.0], [70.0, 883.5], [71.0, 994.0], [68.0, 877.5], [74.0, 829.0], [72.0, 818.0], [24.0, 99.0], [28.0, 480.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 99.0, "minX": 3.0, "maxY": 1218.0, "series": [{"data": [[32.0, 1218.0], [35.0, 1144.0], [38.0, 1069.5], [39.0, 1129.0], [41.0, 986.0], [40.0, 1102.0], [43.0, 1034.0], [42.0, 1127.5], [44.0, 1065.5], [45.0, 1047.0], [46.0, 1050.0], [47.0, 1101.0], [48.0, 1043.0], [49.0, 989.0], [3.0, 853.0], [51.0, 961.0], [50.0, 946.0], [52.0, 912.5], [53.0, 976.0], [54.0, 800.0], [55.0, 931.0], [56.0, 733.5], [57.0, 900.0], [58.0, 935.5], [59.0, 851.0], [60.0, 923.5], [61.0, 844.0], [63.0, 839.0], [62.0, 895.0], [67.0, 954.5], [65.0, 830.5], [64.0, 994.0], [69.0, 723.0], [70.0, 883.5], [71.0, 994.0], [68.0, 877.5], [74.0, 829.0], [72.0, 818.0], [24.0, 99.0], [28.0, 480.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 6.3, "minX": 1.79683938E12, "maxY": 53.43333333333333, "series": [{"data": [[1.79683938E12, 6.3], [1.7968395E12, 44.46666666666667], [1.79683944E12, 53.43333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968395E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 5.566666666666666, "minX": 1.79683938E12, "maxY": 53.35, "series": [{"data": [[1.79683938E12, 5.566666666666666], [1.7968395E12, 45.28333333333333], [1.79683944E12, 53.35]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968395E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 5.566666666666666, "minX": 1.79683938E12, "maxY": 53.35, "series": [{"data": [[1.79683938E12, 5.566666666666666], [1.7968395E12, 45.28333333333333], [1.79683944E12, 53.35]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968395E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 5.566666666666666, "minX": 1.79683938E12, "maxY": 53.35, "series": [{"data": [[1.79683938E12, 5.566666666666666], [1.7968395E12, 45.28333333333333], [1.79683944E12, 53.35]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968395E12, "title": "Total Transactions Per Second"}},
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

