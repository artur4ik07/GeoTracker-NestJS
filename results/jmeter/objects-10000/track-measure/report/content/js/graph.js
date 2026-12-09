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
        data: {"result": {"minY": 124.0, "minX": 0.0, "maxY": 2454.0, "series": [{"data": [[0.0, 124.0], [0.1, 146.0], [0.2, 176.0], [0.3, 196.0], [0.4, 209.0], [0.5, 230.0], [0.6, 253.0], [0.7, 272.0], [0.8, 297.0], [0.9, 310.0], [1.0, 332.0], [1.1, 355.0], [1.2, 372.0], [1.3, 386.0], [1.4, 400.0], [1.5, 407.0], [1.6, 417.0], [1.7, 427.0], [1.8, 439.0], [1.9, 451.0], [2.0, 474.0], [2.1, 499.0], [2.2, 523.0], [2.3, 542.0], [2.4, 552.0], [2.5, 558.0], [2.6, 563.0], [2.7, 567.0], [2.8, 573.0], [2.9, 575.0], [3.0, 577.0], [3.1, 580.0], [3.2, 582.0], [3.3, 585.0], [3.4, 586.0], [3.5, 592.0], [3.6, 594.0], [3.7, 596.0], [3.8, 597.0], [3.9, 598.0], [4.0, 600.0], [4.1, 602.0], [4.2, 604.0], [4.3, 606.0], [4.4, 608.0], [4.5, 609.0], [4.6, 611.0], [4.7, 613.0], [4.8, 615.0], [4.9, 616.0], [5.0, 617.0], [5.1, 618.0], [5.2, 618.0], [5.3, 619.0], [5.4, 620.0], [5.5, 622.0], [5.6, 622.0], [5.7, 623.0], [5.8, 625.0], [5.9, 626.0], [6.0, 627.0], [6.1, 628.0], [6.2, 630.0], [6.3, 632.0], [6.4, 633.0], [6.5, 635.0], [6.6, 639.0], [6.7, 641.0], [6.8, 642.0], [6.9, 643.0], [7.0, 644.0], [7.1, 645.0], [7.2, 647.0], [7.3, 648.0], [7.4, 649.0], [7.5, 650.0], [7.6, 652.0], [7.7, 653.0], [7.8, 655.0], [7.9, 656.0], [8.0, 658.0], [8.1, 659.0], [8.2, 660.0], [8.3, 662.0], [8.4, 664.0], [8.5, 665.0], [8.6, 666.0], [8.7, 667.0], [8.8, 668.0], [8.9, 669.0], [9.0, 670.0], [9.1, 671.0], [9.2, 672.0], [9.3, 674.0], [9.4, 674.0], [9.5, 675.0], [9.6, 676.0], [9.7, 677.0], [9.8, 679.0], [9.9, 680.0], [10.0, 681.0], [10.1, 682.0], [10.2, 682.0], [10.3, 684.0], [10.4, 684.0], [10.5, 685.0], [10.6, 685.0], [10.7, 686.0], [10.8, 687.0], [10.9, 688.0], [11.0, 689.0], [11.1, 690.0], [11.2, 691.0], [11.3, 692.0], [11.4, 693.0], [11.5, 694.0], [11.6, 695.0], [11.7, 696.0], [11.8, 697.0], [11.9, 698.0], [12.0, 698.0], [12.1, 699.0], [12.2, 699.0], [12.3, 701.0], [12.4, 702.0], [12.5, 703.0], [12.6, 704.0], [12.7, 704.0], [12.8, 705.0], [12.9, 706.0], [13.0, 707.0], [13.1, 708.0], [13.2, 709.0], [13.3, 710.0], [13.4, 711.0], [13.5, 711.0], [13.6, 712.0], [13.7, 713.0], [13.8, 713.0], [13.9, 714.0], [14.0, 715.0], [14.1, 715.0], [14.2, 716.0], [14.3, 717.0], [14.4, 718.0], [14.5, 718.0], [14.6, 719.0], [14.7, 720.0], [14.8, 721.0], [14.9, 721.0], [15.0, 722.0], [15.1, 723.0], [15.2, 723.0], [15.3, 724.0], [15.4, 725.0], [15.5, 726.0], [15.6, 728.0], [15.7, 730.0], [15.8, 731.0], [15.9, 732.0], [16.0, 733.0], [16.1, 734.0], [16.2, 736.0], [16.3, 737.0], [16.4, 739.0], [16.5, 740.0], [16.6, 741.0], [16.7, 742.0], [16.8, 744.0], [16.9, 745.0], [17.0, 747.0], [17.1, 748.0], [17.2, 749.0], [17.3, 751.0], [17.4, 752.0], [17.5, 754.0], [17.6, 754.0], [17.7, 755.0], [17.8, 756.0], [17.9, 756.0], [18.0, 757.0], [18.1, 759.0], [18.2, 760.0], [18.3, 760.0], [18.4, 761.0], [18.5, 762.0], [18.6, 763.0], [18.7, 763.0], [18.8, 764.0], [18.9, 765.0], [19.0, 766.0], [19.1, 767.0], [19.2, 767.0], [19.3, 769.0], [19.4, 769.0], [19.5, 770.0], [19.6, 770.0], [19.7, 771.0], [19.8, 771.0], [19.9, 772.0], [20.0, 773.0], [20.1, 774.0], [20.2, 774.0], [20.3, 775.0], [20.4, 775.0], [20.5, 776.0], [20.6, 777.0], [20.7, 777.0], [20.8, 778.0], [20.9, 779.0], [21.0, 780.0], [21.1, 780.0], [21.2, 781.0], [21.3, 781.0], [21.4, 782.0], [21.5, 782.0], [21.6, 783.0], [21.7, 783.0], [21.8, 784.0], [21.9, 785.0], [22.0, 785.0], [22.1, 785.0], [22.2, 786.0], [22.3, 786.0], [22.4, 787.0], [22.5, 788.0], [22.6, 788.0], [22.7, 789.0], [22.8, 790.0], [22.9, 790.0], [23.0, 791.0], [23.1, 792.0], [23.2, 793.0], [23.3, 794.0], [23.4, 794.0], [23.5, 795.0], [23.6, 796.0], [23.7, 797.0], [23.8, 797.0], [23.9, 798.0], [24.0, 798.0], [24.1, 799.0], [24.2, 799.0], [24.3, 799.0], [24.4, 800.0], [24.5, 801.0], [24.6, 801.0], [24.7, 802.0], [24.8, 803.0], [24.9, 803.0], [25.0, 804.0], [25.1, 804.0], [25.2, 805.0], [25.3, 805.0], [25.4, 806.0], [25.5, 806.0], [25.6, 806.0], [25.7, 808.0], [25.8, 808.0], [25.9, 809.0], [26.0, 809.0], [26.1, 810.0], [26.2, 810.0], [26.3, 811.0], [26.4, 811.0], [26.5, 811.0], [26.6, 812.0], [26.7, 813.0], [26.8, 813.0], [26.9, 814.0], [27.0, 814.0], [27.1, 815.0], [27.2, 815.0], [27.3, 815.0], [27.4, 816.0], [27.5, 816.0], [27.6, 817.0], [27.7, 817.0], [27.8, 817.0], [27.9, 818.0], [28.0, 818.0], [28.1, 819.0], [28.2, 819.0], [28.3, 820.0], [28.4, 820.0], [28.5, 821.0], [28.6, 821.0], [28.7, 822.0], [28.8, 823.0], [28.9, 823.0], [29.0, 824.0], [29.1, 824.0], [29.2, 824.0], [29.3, 824.0], [29.4, 825.0], [29.5, 825.0], [29.6, 826.0], [29.7, 826.0], [29.8, 826.0], [29.9, 827.0], [30.0, 827.0], [30.1, 828.0], [30.2, 828.0], [30.3, 829.0], [30.4, 829.0], [30.5, 830.0], [30.6, 831.0], [30.7, 831.0], [30.8, 832.0], [30.9, 832.0], [31.0, 833.0], [31.1, 833.0], [31.2, 833.0], [31.3, 834.0], [31.4, 834.0], [31.5, 834.0], [31.6, 835.0], [31.7, 835.0], [31.8, 836.0], [31.9, 836.0], [32.0, 837.0], [32.1, 837.0], [32.2, 838.0], [32.3, 838.0], [32.4, 839.0], [32.5, 839.0], [32.6, 839.0], [32.7, 840.0], [32.8, 840.0], [32.9, 840.0], [33.0, 841.0], [33.1, 841.0], [33.2, 842.0], [33.3, 842.0], [33.4, 843.0], [33.5, 843.0], [33.6, 843.0], [33.7, 844.0], [33.8, 844.0], [33.9, 844.0], [34.0, 845.0], [34.1, 845.0], [34.2, 845.0], [34.3, 846.0], [34.4, 846.0], [34.5, 846.0], [34.6, 846.0], [34.7, 847.0], [34.8, 847.0], [34.9, 847.0], [35.0, 848.0], [35.1, 848.0], [35.2, 848.0], [35.3, 848.0], [35.4, 849.0], [35.5, 849.0], [35.6, 849.0], [35.7, 850.0], [35.8, 850.0], [35.9, 850.0], [36.0, 851.0], [36.1, 852.0], [36.2, 852.0], [36.3, 852.0], [36.4, 853.0], [36.5, 853.0], [36.6, 853.0], [36.7, 854.0], [36.8, 854.0], [36.9, 855.0], [37.0, 855.0], [37.1, 856.0], [37.2, 856.0], [37.3, 857.0], [37.4, 857.0], [37.5, 858.0], [37.6, 858.0], [37.7, 859.0], [37.8, 859.0], [37.9, 860.0], [38.0, 860.0], [38.1, 860.0], [38.2, 860.0], [38.3, 861.0], [38.4, 861.0], [38.5, 862.0], [38.6, 862.0], [38.7, 862.0], [38.8, 863.0], [38.9, 863.0], [39.0, 864.0], [39.1, 864.0], [39.2, 865.0], [39.3, 865.0], [39.4, 865.0], [39.5, 866.0], [39.6, 866.0], [39.7, 867.0], [39.8, 867.0], [39.9, 867.0], [40.0, 868.0], [40.1, 868.0], [40.2, 869.0], [40.3, 869.0], [40.4, 869.0], [40.5, 870.0], [40.6, 870.0], [40.7, 870.0], [40.8, 872.0], [40.9, 872.0], [41.0, 873.0], [41.1, 873.0], [41.2, 873.0], [41.3, 873.0], [41.4, 874.0], [41.5, 874.0], [41.6, 875.0], [41.7, 875.0], [41.8, 875.0], [41.9, 875.0], [42.0, 876.0], [42.1, 876.0], [42.2, 877.0], [42.3, 877.0], [42.4, 878.0], [42.5, 878.0], [42.6, 878.0], [42.7, 879.0], [42.8, 879.0], [42.9, 880.0], [43.0, 880.0], [43.1, 880.0], [43.2, 881.0], [43.3, 881.0], [43.4, 881.0], [43.5, 882.0], [43.6, 882.0], [43.7, 882.0], [43.8, 883.0], [43.9, 883.0], [44.0, 883.0], [44.1, 884.0], [44.2, 884.0], [44.3, 885.0], [44.4, 885.0], [44.5, 885.0], [44.6, 886.0], [44.7, 886.0], [44.8, 886.0], [44.9, 887.0], [45.0, 887.0], [45.1, 887.0], [45.2, 887.0], [45.3, 888.0], [45.4, 888.0], [45.5, 888.0], [45.6, 889.0], [45.7, 889.0], [45.8, 889.0], [45.9, 890.0], [46.0, 890.0], [46.1, 891.0], [46.2, 891.0], [46.3, 891.0], [46.4, 892.0], [46.5, 893.0], [46.6, 893.0], [46.7, 894.0], [46.8, 894.0], [46.9, 895.0], [47.0, 895.0], [47.1, 895.0], [47.2, 896.0], [47.3, 896.0], [47.4, 897.0], [47.5, 897.0], [47.6, 898.0], [47.7, 898.0], [47.8, 898.0], [47.9, 899.0], [48.0, 900.0], [48.1, 900.0], [48.2, 901.0], [48.3, 901.0], [48.4, 902.0], [48.5, 902.0], [48.6, 903.0], [48.7, 903.0], [48.8, 904.0], [48.9, 904.0], [49.0, 904.0], [49.1, 905.0], [49.2, 906.0], [49.3, 906.0], [49.4, 907.0], [49.5, 907.0], [49.6, 907.0], [49.7, 908.0], [49.8, 908.0], [49.9, 909.0], [50.0, 909.0], [50.1, 910.0], [50.2, 910.0], [50.3, 910.0], [50.4, 911.0], [50.5, 912.0], [50.6, 912.0], [50.7, 913.0], [50.8, 913.0], [50.9, 914.0], [51.0, 914.0], [51.1, 915.0], [51.2, 915.0], [51.3, 916.0], [51.4, 916.0], [51.5, 917.0], [51.6, 917.0], [51.7, 917.0], [51.8, 918.0], [51.9, 918.0], [52.0, 918.0], [52.1, 919.0], [52.2, 919.0], [52.3, 920.0], [52.4, 920.0], [52.5, 920.0], [52.6, 921.0], [52.7, 921.0], [52.8, 921.0], [52.9, 922.0], [53.0, 922.0], [53.1, 923.0], [53.2, 923.0], [53.3, 924.0], [53.4, 924.0], [53.5, 924.0], [53.6, 925.0], [53.7, 925.0], [53.8, 926.0], [53.9, 926.0], [54.0, 926.0], [54.1, 927.0], [54.2, 928.0], [54.3, 928.0], [54.4, 929.0], [54.5, 929.0], [54.6, 929.0], [54.7, 930.0], [54.8, 930.0], [54.9, 931.0], [55.0, 931.0], [55.1, 932.0], [55.2, 932.0], [55.3, 933.0], [55.4, 933.0], [55.5, 934.0], [55.6, 934.0], [55.7, 934.0], [55.8, 935.0], [55.9, 935.0], [56.0, 935.0], [56.1, 936.0], [56.2, 936.0], [56.3, 936.0], [56.4, 936.0], [56.5, 937.0], [56.6, 937.0], [56.7, 937.0], [56.8, 937.0], [56.9, 938.0], [57.0, 938.0], [57.1, 938.0], [57.2, 938.0], [57.3, 939.0], [57.4, 939.0], [57.5, 939.0], [57.6, 940.0], [57.7, 940.0], [57.8, 940.0], [57.9, 941.0], [58.0, 941.0], [58.1, 942.0], [58.2, 942.0], [58.3, 942.0], [58.4, 942.0], [58.5, 943.0], [58.6, 943.0], [58.7, 944.0], [58.8, 944.0], [58.9, 945.0], [59.0, 945.0], [59.1, 945.0], [59.2, 946.0], [59.3, 947.0], [59.4, 947.0], [59.5, 947.0], [59.6, 948.0], [59.7, 948.0], [59.8, 948.0], [59.9, 949.0], [60.0, 949.0], [60.1, 949.0], [60.2, 950.0], [60.3, 950.0], [60.4, 951.0], [60.5, 951.0], [60.6, 952.0], [60.7, 952.0], [60.8, 953.0], [60.9, 953.0], [61.0, 954.0], [61.1, 954.0], [61.2, 954.0], [61.3, 955.0], [61.4, 955.0], [61.5, 956.0], [61.6, 956.0], [61.7, 957.0], [61.8, 957.0], [61.9, 957.0], [62.0, 958.0], [62.1, 958.0], [62.2, 958.0], [62.3, 959.0], [62.4, 959.0], [62.5, 959.0], [62.6, 960.0], [62.7, 961.0], [62.8, 961.0], [62.9, 962.0], [63.0, 962.0], [63.1, 963.0], [63.2, 963.0], [63.3, 963.0], [63.4, 963.0], [63.5, 964.0], [63.6, 964.0], [63.7, 964.0], [63.8, 964.0], [63.9, 965.0], [64.0, 965.0], [64.1, 966.0], [64.2, 966.0], [64.3, 966.0], [64.4, 966.0], [64.5, 967.0], [64.6, 967.0], [64.7, 968.0], [64.8, 968.0], [64.9, 968.0], [65.0, 968.0], [65.1, 969.0], [65.2, 969.0], [65.3, 969.0], [65.4, 970.0], [65.5, 970.0], [65.6, 971.0], [65.7, 971.0], [65.8, 971.0], [65.9, 972.0], [66.0, 972.0], [66.1, 973.0], [66.2, 973.0], [66.3, 974.0], [66.4, 974.0], [66.5, 974.0], [66.6, 975.0], [66.7, 975.0], [66.8, 976.0], [66.9, 976.0], [67.0, 976.0], [67.1, 977.0], [67.2, 977.0], [67.3, 978.0], [67.4, 978.0], [67.5, 979.0], [67.6, 979.0], [67.7, 980.0], [67.8, 980.0], [67.9, 980.0], [68.0, 980.0], [68.1, 981.0], [68.2, 981.0], [68.3, 982.0], [68.4, 982.0], [68.5, 983.0], [68.6, 983.0], [68.7, 984.0], [68.8, 984.0], [68.9, 985.0], [69.0, 985.0], [69.1, 986.0], [69.2, 986.0], [69.3, 986.0], [69.4, 987.0], [69.5, 987.0], [69.6, 987.0], [69.7, 987.0], [69.8, 988.0], [69.9, 988.0], [70.0, 989.0], [70.1, 989.0], [70.2, 990.0], [70.3, 990.0], [70.4, 991.0], [70.5, 991.0], [70.6, 992.0], [70.7, 992.0], [70.8, 993.0], [70.9, 994.0], [71.0, 994.0], [71.1, 995.0], [71.2, 995.0], [71.3, 995.0], [71.4, 996.0], [71.5, 997.0], [71.6, 997.0], [71.7, 997.0], [71.8, 998.0], [71.9, 998.0], [72.0, 999.0], [72.1, 999.0], [72.2, 1000.0], [72.3, 1001.0], [72.4, 1001.0], [72.5, 1001.0], [72.6, 1002.0], [72.7, 1003.0], [72.8, 1003.0], [72.9, 1004.0], [73.0, 1004.0], [73.1, 1005.0], [73.2, 1006.0], [73.3, 1006.0], [73.4, 1007.0], [73.5, 1007.0], [73.6, 1008.0], [73.7, 1008.0], [73.8, 1009.0], [73.9, 1010.0], [74.0, 1010.0], [74.1, 1011.0], [74.2, 1011.0], [74.3, 1012.0], [74.4, 1012.0], [74.5, 1013.0], [74.6, 1014.0], [74.7, 1014.0], [74.8, 1014.0], [74.9, 1015.0], [75.0, 1015.0], [75.1, 1016.0], [75.2, 1017.0], [75.3, 1017.0], [75.4, 1018.0], [75.5, 1019.0], [75.6, 1019.0], [75.7, 1019.0], [75.8, 1020.0], [75.9, 1020.0], [76.0, 1021.0], [76.1, 1021.0], [76.2, 1022.0], [76.3, 1022.0], [76.4, 1023.0], [76.5, 1024.0], [76.6, 1024.0], [76.7, 1025.0], [76.8, 1026.0], [76.9, 1026.0], [77.0, 1027.0], [77.1, 1028.0], [77.2, 1029.0], [77.3, 1029.0], [77.4, 1030.0], [77.5, 1031.0], [77.6, 1032.0], [77.7, 1032.0], [77.8, 1033.0], [77.9, 1034.0], [78.0, 1034.0], [78.1, 1035.0], [78.2, 1035.0], [78.3, 1036.0], [78.4, 1037.0], [78.5, 1037.0], [78.6, 1038.0], [78.7, 1039.0], [78.8, 1039.0], [78.9, 1040.0], [79.0, 1041.0], [79.1, 1041.0], [79.2, 1042.0], [79.3, 1042.0], [79.4, 1043.0], [79.5, 1043.0], [79.6, 1044.0], [79.7, 1045.0], [79.8, 1045.0], [79.9, 1046.0], [80.0, 1046.0], [80.1, 1047.0], [80.2, 1048.0], [80.3, 1048.0], [80.4, 1049.0], [80.5, 1050.0], [80.6, 1050.0], [80.7, 1050.0], [80.8, 1051.0], [80.9, 1051.0], [81.0, 1052.0], [81.1, 1052.0], [81.2, 1053.0], [81.3, 1053.0], [81.4, 1054.0], [81.5, 1054.0], [81.6, 1055.0], [81.7, 1056.0], [81.8, 1057.0], [81.9, 1057.0], [82.0, 1057.0], [82.1, 1058.0], [82.2, 1058.0], [82.3, 1059.0], [82.4, 1059.0], [82.5, 1060.0], [82.6, 1060.0], [82.7, 1061.0], [82.8, 1061.0], [82.9, 1062.0], [83.0, 1062.0], [83.1, 1062.0], [83.2, 1063.0], [83.3, 1063.0], [83.4, 1064.0], [83.5, 1064.0], [83.6, 1065.0], [83.7, 1065.0], [83.8, 1065.0], [83.9, 1066.0], [84.0, 1066.0], [84.1, 1067.0], [84.2, 1068.0], [84.3, 1068.0], [84.4, 1068.0], [84.5, 1069.0], [84.6, 1069.0], [84.7, 1070.0], [84.8, 1070.0], [84.9, 1070.0], [85.0, 1071.0], [85.1, 1071.0], [85.2, 1072.0], [85.3, 1073.0], [85.4, 1073.0], [85.5, 1074.0], [85.6, 1074.0], [85.7, 1074.0], [85.8, 1075.0], [85.9, 1076.0], [86.0, 1076.0], [86.1, 1077.0], [86.2, 1077.0], [86.3, 1078.0], [86.4, 1078.0], [86.5, 1079.0], [86.6, 1079.0], [86.7, 1080.0], [86.8, 1081.0], [86.9, 1081.0], [87.0, 1082.0], [87.1, 1082.0], [87.2, 1083.0], [87.3, 1084.0], [87.4, 1084.0], [87.5, 1085.0], [87.6, 1085.0], [87.7, 1086.0], [87.8, 1086.0], [87.9, 1087.0], [88.0, 1088.0], [88.1, 1088.0], [88.2, 1089.0], [88.3, 1090.0], [88.4, 1090.0], [88.5, 1091.0], [88.6, 1091.0], [88.7, 1092.0], [88.8, 1093.0], [88.9, 1093.0], [89.0, 1094.0], [89.1, 1095.0], [89.2, 1096.0], [89.3, 1098.0], [89.4, 1099.0], [89.5, 1099.0], [89.6, 1100.0], [89.7, 1101.0], [89.8, 1101.0], [89.9, 1102.0], [90.0, 1102.0], [90.1, 1103.0], [90.2, 1104.0], [90.3, 1105.0], [90.4, 1105.0], [90.5, 1106.0], [90.6, 1107.0], [90.7, 1107.0], [90.8, 1109.0], [90.9, 1109.0], [91.0, 1110.0], [91.1, 1111.0], [91.2, 1111.0], [91.3, 1113.0], [91.4, 1114.0], [91.5, 1116.0], [91.6, 1118.0], [91.7, 1119.0], [91.8, 1119.0], [91.9, 1121.0], [92.0, 1123.0], [92.1, 1124.0], [92.2, 1127.0], [92.3, 1129.0], [92.4, 1130.0], [92.5, 1132.0], [92.6, 1134.0], [92.7, 1134.0], [92.8, 1135.0], [92.9, 1136.0], [93.0, 1139.0], [93.1, 1140.0], [93.2, 1144.0], [93.3, 1146.0], [93.4, 1147.0], [93.5, 1150.0], [93.6, 1151.0], [93.7, 1153.0], [93.8, 1156.0], [93.9, 1158.0], [94.0, 1160.0], [94.1, 1162.0], [94.2, 1164.0], [94.3, 1165.0], [94.4, 1166.0], [94.5, 1169.0], [94.6, 1171.0], [94.7, 1173.0], [94.8, 1176.0], [94.9, 1177.0], [95.0, 1178.0], [95.1, 1181.0], [95.2, 1183.0], [95.3, 1186.0], [95.4, 1190.0], [95.5, 1191.0], [95.6, 1192.0], [95.7, 1196.0], [95.8, 1199.0], [95.9, 1201.0], [96.0, 1206.0], [96.1, 1210.0], [96.2, 1213.0], [96.3, 1218.0], [96.4, 1220.0], [96.5, 1223.0], [96.6, 1226.0], [96.7, 1230.0], [96.8, 1238.0], [96.9, 1241.0], [97.0, 1245.0], [97.1, 1249.0], [97.2, 1253.0], [97.3, 1262.0], [97.4, 1265.0], [97.5, 1269.0], [97.6, 1271.0], [97.7, 1274.0], [97.8, 1282.0], [97.9, 1288.0], [98.0, 1300.0], [98.1, 1309.0], [98.2, 1315.0], [98.3, 1323.0], [98.4, 1336.0], [98.5, 1354.0], [98.6, 1373.0], [98.7, 1398.0], [98.8, 1424.0], [98.9, 1432.0], [99.0, 1440.0], [99.1, 1449.0], [99.2, 1479.0], [99.3, 1505.0], [99.4, 1516.0], [99.5, 1531.0], [99.6, 1571.0], [99.7, 1620.0], [99.8, 1764.0], [99.9, 2343.0], [100.0, 2454.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 100.0, "maxY": 1540.0, "series": [{"data": [[2100.0, 1.0], [2200.0, 2.0], [2300.0, 2.0], [600.0, 524.0], [2400.0, 5.0], [700.0, 771.0], [200.0, 31.0], [800.0, 1505.0], [900.0, 1540.0], [1000.0, 1107.0], [1100.0, 402.0], [1200.0, 136.0], [300.0, 37.0], [1300.0, 46.0], [1400.0, 37.0], [1500.0, 22.0], [400.0, 45.0], [100.0, 21.0], [1600.0, 9.0], [1700.0, 2.0], [1900.0, 1.0], [500.0, 119.0], [2000.0, 1.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2400.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 45.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6187.0, "series": [{"data": [[0.0, 134.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6187.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 45.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.93263541192537, "minX": 1.79683884E12, "maxY": 50.0, "series": [{"data": [[1.7968389E12, 50.0], [1.79683884E12, 46.93263541192537], [1.79683896E12, 48.5605170387779]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683896E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 256.57142857142856, "minX": 1.0, "maxY": 1021.3333333333334, "series": [{"data": [[2.0, 958.0], [3.0, 950.0], [4.0, 948.0], [5.0, 947.0], [6.0, 950.0], [7.0, 516.6666666666666], [8.0, 930.0], [9.0, 582.0], [10.0, 537.0], [11.0, 1019.7142857142859], [12.0, 306.0], [13.0, 315.75], [14.0, 446.4285714285714], [15.0, 452.75], [16.0, 485.3333333333333], [17.0, 466.5], [18.0, 488.99999999999994], [19.0, 256.57142857142856], [20.0, 402.0], [21.0, 533.0], [22.0, 564.0], [23.0, 625.0], [24.0, 414.91666666666663], [25.0, 432.1111111111111], [26.0, 696.0], [27.0, 624.8000000000001], [28.0, 628.375], [29.0, 825.2], [30.0, 730.8181818181818], [31.0, 624.5624999999999], [32.0, 543.6666666666667], [33.0, 494.3333333333333], [34.0, 507.8181818181818], [35.0, 565.6666666666666], [36.0, 670.9999999999999], [37.0, 843.0], [38.0, 730.5], [39.0, 793.9999999999999], [40.0, 710.5], [41.0, 717.0], [42.0, 924.8571428571428], [43.0, 924.5], [44.0, 1021.3333333333334], [45.0, 1002.9999999999999], [46.0, 1018.2222222222224], [47.0, 975.5], [48.0, 915.8], [49.0, 1017.2], [50.0, 921.9497327989312], [1.0, 965.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.74897895067551, 905.4740810556085]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2482.0833333333335, "minX": 1.79683884E12, "maxY": 452835.8333333333, "series": [{"data": [[1.7968389E12, 452835.8333333333], [1.79683884E12, 299844.8333333333], [1.79683896E12, 116142.65]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968389E12, 9677.5], [1.79683884E12, 6407.916666666667], [1.79683896E12, 2482.0833333333335]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683896E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 896.7732079905995, "minX": 1.79683884E12, "maxY": 916.2840236686388, "series": [{"data": [[1.7968389E12, 900.5479204339965], [1.79683884E12, 916.2840236686388], [1.79683896E12, 896.7732079905995]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683896E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 896.7732079905995, "minX": 1.79683884E12, "maxY": 916.2394173873453, "series": [{"data": [[1.7968389E12, 900.5189873417722], [1.79683884E12, 916.2394173873453], [1.79683896E12, 896.7732079905995]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683896E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683884E12, "maxY": 18.06645425580345, "series": [{"data": [[1.7968389E12, 10.393309222423122], [1.79683884E12, 18.06645425580345], [1.79683896E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683896E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 124.0, "minX": 1.79683884E12, "maxY": 2454.0, "series": [{"data": [[1.7968389E12, 1949.0], [1.79683884E12, 2454.0], [1.79683896E12, 1178.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968389E12, 1086.0], [1.79683884E12, 1164.2], [1.79683896E12, 1035.8000000000002]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968389E12, 1347.0499999999997], [1.79683884E12, 1523.0], [1.79683896E12, 1153.44]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968389E12, 1144.0499999999997], [1.79683884E12, 1263.0], [1.79683896E12, 1066.4]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968389E12, 546.0], [1.79683884E12, 124.0], [1.79683896E12, 602.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968389E12, 903.0], [1.79683884E12, 939.0], [1.79683896E12, 890.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683896E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 214.5, "minX": 2.0, "maxY": 1429.0, "series": [{"data": [[2.0, 305.0], [35.0, 976.5], [39.0, 1060.0], [38.0, 1229.5], [40.0, 1062.0], [41.0, 966.0], [43.0, 1034.0], [42.0, 1104.0], [45.0, 894.0], [44.0, 1048.5], [47.0, 1031.0], [46.0, 1052.5], [49.0, 969.0], [48.0, 1030.5], [51.0, 966.0], [50.0, 888.0], [53.0, 965.5], [52.0, 958.5], [54.0, 920.5], [55.0, 930.0], [56.0, 970.5], [57.0, 842.0], [58.0, 867.0], [59.0, 883.0], [61.0, 820.0], [60.0, 866.0], [62.0, 906.0], [63.0, 744.0], [65.0, 832.0], [64.0, 839.5], [66.0, 1048.0], [69.0, 759.0], [68.0, 809.0], [74.0, 771.0], [78.0, 756.0], [77.0, 811.0], [14.0, 935.0], [26.0, 214.5], [30.0, 1429.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 78.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 214.5, "minX": 2.0, "maxY": 1429.0, "series": [{"data": [[2.0, 300.0], [35.0, 976.5], [39.0, 1060.0], [38.0, 1229.5], [40.0, 1062.0], [41.0, 966.0], [43.0, 1034.0], [42.0, 1104.0], [45.0, 894.0], [44.0, 1048.5], [47.0, 1031.0], [46.0, 1052.5], [49.0, 969.0], [48.0, 1030.5], [51.0, 966.0], [50.0, 887.5], [53.0, 965.5], [52.0, 958.5], [54.0, 920.5], [55.0, 930.0], [56.0, 970.5], [57.0, 842.0], [58.0, 867.0], [59.0, 883.0], [61.0, 820.0], [60.0, 866.0], [62.0, 906.0], [63.0, 744.0], [65.0, 832.0], [64.0, 839.5], [66.0, 1047.5], [69.0, 759.0], [68.0, 809.0], [74.0, 770.5], [78.0, 755.5], [77.0, 811.0], [14.0, 935.0], [26.0, 214.5], [30.0, 1429.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 78.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 13.35, "minX": 1.79683884E12, "maxY": 55.3, "series": [{"data": [[1.7968389E12, 55.3], [1.79683884E12, 37.45], [1.79683896E12, 13.35]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683896E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 14.183333333333334, "minX": 1.79683884E12, "maxY": 55.3, "series": [{"data": [[1.7968389E12, 55.3], [1.79683884E12, 36.61666666666667], [1.79683896E12, 14.183333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683896E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 14.183333333333334, "minX": 1.79683884E12, "maxY": 55.3, "series": [{"data": [[1.7968389E12, 55.3], [1.79683884E12, 36.61666666666667], [1.79683896E12, 14.183333333333334]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683896E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 14.183333333333334, "minX": 1.79683884E12, "maxY": 55.3, "series": [{"data": [[1.7968389E12, 55.3], [1.79683884E12, 36.61666666666667], [1.79683896E12, 14.183333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683896E12, "title": "Total Transactions Per Second"}},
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

