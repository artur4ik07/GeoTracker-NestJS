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
        data: {"result": {"minY": 26.0, "minX": 0.0, "maxY": 5013.0, "series": [{"data": [[0.0, 26.0], [0.1, 86.0], [0.2, 118.0], [0.3, 135.0], [0.4, 140.0], [0.5, 162.0], [0.6, 177.0], [0.7, 189.0], [0.8, 203.0], [0.9, 222.0], [1.0, 240.0], [1.1, 262.0], [1.2, 276.0], [1.3, 293.0], [1.4, 325.0], [1.5, 338.0], [1.6, 353.0], [1.7, 362.0], [1.8, 395.0], [1.9, 419.0], [2.0, 432.0], [2.1, 444.0], [2.2, 450.0], [2.3, 456.0], [2.4, 475.0], [2.5, 480.0], [2.6, 491.0], [2.7, 496.0], [2.8, 504.0], [2.9, 507.0], [3.0, 511.0], [3.1, 518.0], [3.2, 524.0], [3.3, 528.0], [3.4, 531.0], [3.5, 532.0], [3.6, 537.0], [3.7, 540.0], [3.8, 542.0], [3.9, 545.0], [4.0, 547.0], [4.1, 551.0], [4.2, 553.0], [4.3, 555.0], [4.4, 563.0], [4.5, 566.0], [4.6, 569.0], [4.7, 570.0], [4.8, 572.0], [4.9, 574.0], [5.0, 576.0], [5.1, 579.0], [5.2, 580.0], [5.3, 581.0], [5.4, 584.0], [5.5, 585.0], [5.6, 587.0], [5.7, 590.0], [5.8, 592.0], [5.9, 594.0], [6.0, 595.0], [6.1, 597.0], [6.2, 598.0], [6.3, 598.0], [6.4, 599.0], [6.5, 600.0], [6.6, 601.0], [6.7, 602.0], [6.8, 604.0], [6.9, 605.0], [7.0, 606.0], [7.1, 607.0], [7.2, 609.0], [7.3, 609.0], [7.4, 610.0], [7.5, 611.0], [7.6, 613.0], [7.7, 614.0], [7.8, 614.0], [7.9, 615.0], [8.0, 616.0], [8.1, 617.0], [8.2, 618.0], [8.3, 620.0], [8.4, 620.0], [8.5, 621.0], [8.6, 622.0], [8.7, 623.0], [8.8, 624.0], [8.9, 626.0], [9.0, 627.0], [9.1, 628.0], [9.2, 629.0], [9.3, 630.0], [9.4, 631.0], [9.5, 631.0], [9.6, 632.0], [9.7, 633.0], [9.8, 634.0], [9.9, 635.0], [10.0, 635.0], [10.1, 636.0], [10.2, 637.0], [10.3, 638.0], [10.4, 639.0], [10.5, 639.0], [10.6, 640.0], [10.7, 641.0], [10.8, 643.0], [10.9, 643.0], [11.0, 644.0], [11.1, 645.0], [11.2, 646.0], [11.3, 647.0], [11.4, 648.0], [11.5, 649.0], [11.6, 649.0], [11.7, 650.0], [11.8, 651.0], [11.9, 652.0], [12.0, 653.0], [12.1, 654.0], [12.2, 655.0], [12.3, 656.0], [12.4, 657.0], [12.5, 657.0], [12.6, 657.0], [12.7, 659.0], [12.8, 659.0], [12.9, 660.0], [13.0, 661.0], [13.1, 661.0], [13.2, 662.0], [13.3, 663.0], [13.4, 663.0], [13.5, 664.0], [13.6, 664.0], [13.7, 665.0], [13.8, 666.0], [13.9, 667.0], [14.0, 668.0], [14.1, 669.0], [14.2, 670.0], [14.3, 670.0], [14.4, 671.0], [14.5, 671.0], [14.6, 672.0], [14.7, 672.0], [14.8, 673.0], [14.9, 674.0], [15.0, 674.0], [15.1, 675.0], [15.2, 676.0], [15.3, 677.0], [15.4, 678.0], [15.5, 678.0], [15.6, 679.0], [15.7, 679.0], [15.8, 681.0], [15.9, 682.0], [16.0, 682.0], [16.1, 683.0], [16.2, 683.0], [16.3, 684.0], [16.4, 685.0], [16.5, 686.0], [16.6, 686.0], [16.7, 687.0], [16.8, 688.0], [16.9, 689.0], [17.0, 689.0], [17.1, 690.0], [17.2, 690.0], [17.3, 692.0], [17.4, 692.0], [17.5, 692.0], [17.6, 694.0], [17.7, 695.0], [17.8, 696.0], [17.9, 697.0], [18.0, 698.0], [18.1, 698.0], [18.2, 699.0], [18.3, 700.0], [18.4, 701.0], [18.5, 702.0], [18.6, 703.0], [18.7, 703.0], [18.8, 704.0], [18.9, 705.0], [19.0, 705.0], [19.1, 706.0], [19.2, 707.0], [19.3, 708.0], [19.4, 708.0], [19.5, 709.0], [19.6, 710.0], [19.7, 711.0], [19.8, 711.0], [19.9, 712.0], [20.0, 713.0], [20.1, 713.0], [20.2, 714.0], [20.3, 715.0], [20.4, 715.0], [20.5, 716.0], [20.6, 716.0], [20.7, 717.0], [20.8, 718.0], [20.9, 719.0], [21.0, 720.0], [21.1, 720.0], [21.2, 721.0], [21.3, 722.0], [21.4, 722.0], [21.5, 723.0], [21.6, 724.0], [21.7, 725.0], [21.8, 726.0], [21.9, 726.0], [22.0, 727.0], [22.1, 728.0], [22.2, 728.0], [22.3, 729.0], [22.4, 730.0], [22.5, 731.0], [22.6, 731.0], [22.7, 732.0], [22.8, 733.0], [22.9, 733.0], [23.0, 734.0], [23.1, 735.0], [23.2, 735.0], [23.3, 736.0], [23.4, 736.0], [23.5, 737.0], [23.6, 738.0], [23.7, 739.0], [23.8, 739.0], [23.9, 740.0], [24.0, 741.0], [24.1, 742.0], [24.2, 742.0], [24.3, 743.0], [24.4, 743.0], [24.5, 744.0], [24.6, 744.0], [24.7, 745.0], [24.8, 746.0], [24.9, 746.0], [25.0, 747.0], [25.1, 748.0], [25.2, 748.0], [25.3, 749.0], [25.4, 750.0], [25.5, 750.0], [25.6, 751.0], [25.7, 752.0], [25.8, 752.0], [25.9, 753.0], [26.0, 754.0], [26.1, 755.0], [26.2, 755.0], [26.3, 756.0], [26.4, 757.0], [26.5, 757.0], [26.6, 758.0], [26.7, 758.0], [26.8, 759.0], [26.9, 759.0], [27.0, 761.0], [27.1, 761.0], [27.2, 762.0], [27.3, 763.0], [27.4, 764.0], [27.5, 764.0], [27.6, 765.0], [27.7, 766.0], [27.8, 766.0], [27.9, 767.0], [28.0, 768.0], [28.1, 768.0], [28.2, 768.0], [28.3, 769.0], [28.4, 769.0], [28.5, 770.0], [28.6, 770.0], [28.7, 771.0], [28.8, 772.0], [28.9, 772.0], [29.0, 773.0], [29.1, 773.0], [29.2, 774.0], [29.3, 774.0], [29.4, 775.0], [29.5, 775.0], [29.6, 776.0], [29.7, 776.0], [29.8, 777.0], [29.9, 778.0], [30.0, 779.0], [30.1, 779.0], [30.2, 780.0], [30.3, 780.0], [30.4, 780.0], [30.5, 781.0], [30.6, 781.0], [30.7, 782.0], [30.8, 782.0], [30.9, 783.0], [31.0, 783.0], [31.1, 784.0], [31.2, 785.0], [31.3, 785.0], [31.4, 786.0], [31.5, 787.0], [31.6, 787.0], [31.7, 787.0], [31.8, 787.0], [31.9, 789.0], [32.0, 789.0], [32.1, 789.0], [32.2, 789.0], [32.3, 790.0], [32.4, 790.0], [32.5, 791.0], [32.6, 792.0], [32.7, 792.0], [32.8, 793.0], [32.9, 794.0], [33.0, 794.0], [33.1, 795.0], [33.2, 795.0], [33.3, 796.0], [33.4, 796.0], [33.5, 797.0], [33.6, 797.0], [33.7, 798.0], [33.8, 798.0], [33.9, 798.0], [34.0, 799.0], [34.1, 799.0], [34.2, 799.0], [34.3, 800.0], [34.4, 800.0], [34.5, 800.0], [34.6, 801.0], [34.7, 801.0], [34.8, 802.0], [34.9, 802.0], [35.0, 803.0], [35.1, 803.0], [35.2, 804.0], [35.3, 804.0], [35.4, 805.0], [35.5, 806.0], [35.6, 806.0], [35.7, 807.0], [35.8, 807.0], [35.9, 807.0], [36.0, 808.0], [36.1, 808.0], [36.2, 808.0], [36.3, 808.0], [36.4, 809.0], [36.5, 809.0], [36.6, 810.0], [36.7, 810.0], [36.8, 810.0], [36.9, 811.0], [37.0, 811.0], [37.1, 812.0], [37.2, 812.0], [37.3, 814.0], [37.4, 814.0], [37.5, 814.0], [37.6, 815.0], [37.7, 815.0], [37.8, 816.0], [37.9, 816.0], [38.0, 817.0], [38.1, 817.0], [38.2, 818.0], [38.3, 819.0], [38.4, 819.0], [38.5, 820.0], [38.6, 820.0], [38.7, 820.0], [38.8, 821.0], [38.9, 821.0], [39.0, 821.0], [39.1, 822.0], [39.2, 822.0], [39.3, 823.0], [39.4, 824.0], [39.5, 824.0], [39.6, 824.0], [39.7, 825.0], [39.8, 825.0], [39.9, 826.0], [40.0, 827.0], [40.1, 828.0], [40.2, 828.0], [40.3, 829.0], [40.4, 829.0], [40.5, 830.0], [40.6, 831.0], [40.7, 831.0], [40.8, 831.0], [40.9, 832.0], [41.0, 832.0], [41.1, 833.0], [41.2, 833.0], [41.3, 834.0], [41.4, 834.0], [41.5, 835.0], [41.6, 835.0], [41.7, 835.0], [41.8, 836.0], [41.9, 836.0], [42.0, 837.0], [42.1, 837.0], [42.2, 838.0], [42.3, 838.0], [42.4, 839.0], [42.5, 839.0], [42.6, 840.0], [42.7, 840.0], [42.8, 840.0], [42.9, 841.0], [43.0, 841.0], [43.1, 842.0], [43.2, 842.0], [43.3, 843.0], [43.4, 843.0], [43.5, 843.0], [43.6, 844.0], [43.7, 845.0], [43.8, 845.0], [43.9, 846.0], [44.0, 846.0], [44.1, 847.0], [44.2, 847.0], [44.3, 847.0], [44.4, 848.0], [44.5, 848.0], [44.6, 848.0], [44.7, 849.0], [44.8, 850.0], [44.9, 850.0], [45.0, 850.0], [45.1, 851.0], [45.2, 852.0], [45.3, 852.0], [45.4, 852.0], [45.5, 853.0], [45.6, 853.0], [45.7, 853.0], [45.8, 854.0], [45.9, 854.0], [46.0, 855.0], [46.1, 855.0], [46.2, 856.0], [46.3, 856.0], [46.4, 857.0], [46.5, 857.0], [46.6, 858.0], [46.7, 858.0], [46.8, 859.0], [46.9, 859.0], [47.0, 860.0], [47.1, 860.0], [47.2, 861.0], [47.3, 861.0], [47.4, 862.0], [47.5, 862.0], [47.6, 863.0], [47.7, 863.0], [47.8, 864.0], [47.9, 864.0], [48.0, 865.0], [48.1, 865.0], [48.2, 866.0], [48.3, 867.0], [48.4, 867.0], [48.5, 868.0], [48.6, 869.0], [48.7, 869.0], [48.8, 870.0], [48.9, 870.0], [49.0, 871.0], [49.1, 872.0], [49.2, 872.0], [49.3, 873.0], [49.4, 874.0], [49.5, 874.0], [49.6, 875.0], [49.7, 875.0], [49.8, 876.0], [49.9, 876.0], [50.0, 877.0], [50.1, 878.0], [50.2, 878.0], [50.3, 878.0], [50.4, 879.0], [50.5, 879.0], [50.6, 879.0], [50.7, 880.0], [50.8, 880.0], [50.9, 881.0], [51.0, 881.0], [51.1, 882.0], [51.2, 883.0], [51.3, 883.0], [51.4, 883.0], [51.5, 884.0], [51.6, 884.0], [51.7, 885.0], [51.8, 886.0], [51.9, 886.0], [52.0, 886.0], [52.1, 887.0], [52.2, 887.0], [52.3, 888.0], [52.4, 888.0], [52.5, 888.0], [52.6, 889.0], [52.7, 890.0], [52.8, 890.0], [52.9, 891.0], [53.0, 891.0], [53.1, 892.0], [53.2, 892.0], [53.3, 893.0], [53.4, 893.0], [53.5, 893.0], [53.6, 894.0], [53.7, 895.0], [53.8, 895.0], [53.9, 896.0], [54.0, 896.0], [54.1, 897.0], [54.2, 898.0], [54.3, 898.0], [54.4, 899.0], [54.5, 899.0], [54.6, 899.0], [54.7, 900.0], [54.8, 901.0], [54.9, 901.0], [55.0, 901.0], [55.1, 902.0], [55.2, 902.0], [55.3, 903.0], [55.4, 903.0], [55.5, 904.0], [55.6, 904.0], [55.7, 905.0], [55.8, 906.0], [55.9, 906.0], [56.0, 907.0], [56.1, 907.0], [56.2, 908.0], [56.3, 908.0], [56.4, 909.0], [56.5, 909.0], [56.6, 910.0], [56.7, 910.0], [56.8, 911.0], [56.9, 911.0], [57.0, 912.0], [57.1, 913.0], [57.2, 914.0], [57.3, 914.0], [57.4, 915.0], [57.5, 916.0], [57.6, 916.0], [57.7, 918.0], [57.8, 918.0], [57.9, 919.0], [58.0, 920.0], [58.1, 921.0], [58.2, 921.0], [58.3, 922.0], [58.4, 923.0], [58.5, 923.0], [58.6, 924.0], [58.7, 925.0], [58.8, 925.0], [58.9, 926.0], [59.0, 927.0], [59.1, 927.0], [59.2, 928.0], [59.3, 929.0], [59.4, 930.0], [59.5, 931.0], [59.6, 931.0], [59.7, 932.0], [59.8, 933.0], [59.9, 934.0], [60.0, 934.0], [60.1, 935.0], [60.2, 935.0], [60.3, 937.0], [60.4, 937.0], [60.5, 937.0], [60.6, 937.0], [60.7, 938.0], [60.8, 938.0], [60.9, 939.0], [61.0, 939.0], [61.1, 940.0], [61.2, 941.0], [61.3, 941.0], [61.4, 942.0], [61.5, 942.0], [61.6, 943.0], [61.7, 944.0], [61.8, 944.0], [61.9, 945.0], [62.0, 946.0], [62.1, 946.0], [62.2, 947.0], [62.3, 948.0], [62.4, 949.0], [62.5, 949.0], [62.6, 950.0], [62.7, 950.0], [62.8, 950.0], [62.9, 951.0], [63.0, 951.0], [63.1, 951.0], [63.2, 952.0], [63.3, 953.0], [63.4, 954.0], [63.5, 954.0], [63.6, 955.0], [63.7, 955.0], [63.8, 955.0], [63.9, 956.0], [64.0, 956.0], [64.1, 957.0], [64.2, 957.0], [64.3, 957.0], [64.4, 958.0], [64.5, 958.0], [64.6, 958.0], [64.7, 959.0], [64.8, 960.0], [64.9, 961.0], [65.0, 961.0], [65.1, 962.0], [65.2, 963.0], [65.3, 963.0], [65.4, 964.0], [65.5, 965.0], [65.6, 965.0], [65.7, 966.0], [65.8, 967.0], [65.9, 967.0], [66.0, 968.0], [66.1, 968.0], [66.2, 969.0], [66.3, 970.0], [66.4, 971.0], [66.5, 971.0], [66.6, 971.0], [66.7, 972.0], [66.8, 973.0], [66.9, 973.0], [67.0, 974.0], [67.1, 974.0], [67.2, 975.0], [67.3, 975.0], [67.4, 976.0], [67.5, 976.0], [67.6, 977.0], [67.7, 978.0], [67.8, 979.0], [67.9, 979.0], [68.0, 981.0], [68.1, 982.0], [68.2, 983.0], [68.3, 984.0], [68.4, 985.0], [68.5, 985.0], [68.6, 986.0], [68.7, 986.0], [68.8, 988.0], [68.9, 988.0], [69.0, 989.0], [69.1, 989.0], [69.2, 990.0], [69.3, 990.0], [69.4, 991.0], [69.5, 992.0], [69.6, 993.0], [69.7, 994.0], [69.8, 994.0], [69.9, 995.0], [70.0, 995.0], [70.1, 996.0], [70.2, 997.0], [70.3, 998.0], [70.4, 999.0], [70.5, 999.0], [70.6, 1000.0], [70.7, 1001.0], [70.8, 1002.0], [70.9, 1002.0], [71.0, 1003.0], [71.1, 1004.0], [71.2, 1004.0], [71.3, 1005.0], [71.4, 1006.0], [71.5, 1007.0], [71.6, 1007.0], [71.7, 1008.0], [71.8, 1008.0], [71.9, 1008.0], [72.0, 1009.0], [72.1, 1010.0], [72.2, 1010.0], [72.3, 1011.0], [72.4, 1011.0], [72.5, 1012.0], [72.6, 1012.0], [72.7, 1013.0], [72.8, 1013.0], [72.9, 1014.0], [73.0, 1014.0], [73.1, 1015.0], [73.2, 1015.0], [73.3, 1016.0], [73.4, 1016.0], [73.5, 1017.0], [73.6, 1017.0], [73.7, 1018.0], [73.8, 1019.0], [73.9, 1019.0], [74.0, 1020.0], [74.1, 1021.0], [74.2, 1022.0], [74.3, 1022.0], [74.4, 1023.0], [74.5, 1024.0], [74.6, 1024.0], [74.7, 1025.0], [74.8, 1025.0], [74.9, 1026.0], [75.0, 1026.0], [75.1, 1027.0], [75.2, 1028.0], [75.3, 1029.0], [75.4, 1030.0], [75.5, 1030.0], [75.6, 1031.0], [75.7, 1032.0], [75.8, 1032.0], [75.9, 1032.0], [76.0, 1033.0], [76.1, 1033.0], [76.2, 1034.0], [76.3, 1035.0], [76.4, 1035.0], [76.5, 1036.0], [76.6, 1036.0], [76.7, 1037.0], [76.8, 1038.0], [76.9, 1038.0], [77.0, 1039.0], [77.1, 1040.0], [77.2, 1041.0], [77.3, 1041.0], [77.4, 1042.0], [77.5, 1043.0], [77.6, 1043.0], [77.7, 1044.0], [77.8, 1044.0], [77.9, 1045.0], [78.0, 1046.0], [78.1, 1046.0], [78.2, 1047.0], [78.3, 1048.0], [78.4, 1050.0], [78.5, 1051.0], [78.6, 1052.0], [78.7, 1053.0], [78.8, 1053.0], [78.9, 1054.0], [79.0, 1055.0], [79.1, 1056.0], [79.2, 1056.0], [79.3, 1057.0], [79.4, 1058.0], [79.5, 1059.0], [79.6, 1060.0], [79.7, 1061.0], [79.8, 1064.0], [79.9, 1064.0], [80.0, 1065.0], [80.1, 1066.0], [80.2, 1067.0], [80.3, 1068.0], [80.4, 1069.0], [80.5, 1070.0], [80.6, 1071.0], [80.7, 1072.0], [80.8, 1073.0], [80.9, 1074.0], [81.0, 1076.0], [81.1, 1078.0], [81.2, 1079.0], [81.3, 1080.0], [81.4, 1081.0], [81.5, 1082.0], [81.6, 1084.0], [81.7, 1085.0], [81.8, 1086.0], [81.9, 1087.0], [82.0, 1089.0], [82.1, 1090.0], [82.2, 1092.0], [82.3, 1093.0], [82.4, 1093.0], [82.5, 1094.0], [82.6, 1095.0], [82.7, 1096.0], [82.8, 1097.0], [82.9, 1099.0], [83.0, 1100.0], [83.1, 1100.0], [83.2, 1101.0], [83.3, 1102.0], [83.4, 1103.0], [83.5, 1104.0], [83.6, 1105.0], [83.7, 1106.0], [83.8, 1107.0], [83.9, 1108.0], [84.0, 1109.0], [84.1, 1110.0], [84.2, 1111.0], [84.3, 1113.0], [84.4, 1113.0], [84.5, 1114.0], [84.6, 1116.0], [84.7, 1117.0], [84.8, 1119.0], [84.9, 1120.0], [85.0, 1122.0], [85.1, 1125.0], [85.2, 1127.0], [85.3, 1129.0], [85.4, 1134.0], [85.5, 1136.0], [85.6, 1139.0], [85.7, 1143.0], [85.8, 1145.0], [85.9, 1147.0], [86.0, 1150.0], [86.1, 1154.0], [86.2, 1156.0], [86.3, 1157.0], [86.4, 1159.0], [86.5, 1160.0], [86.6, 1162.0], [86.7, 1164.0], [86.8, 1166.0], [86.9, 1167.0], [87.0, 1170.0], [87.1, 1171.0], [87.2, 1173.0], [87.3, 1176.0], [87.4, 1178.0], [87.5, 1181.0], [87.6, 1183.0], [87.7, 1186.0], [87.8, 1189.0], [87.9, 1192.0], [88.0, 1194.0], [88.1, 1196.0], [88.2, 1197.0], [88.3, 1198.0], [88.4, 1200.0], [88.5, 1201.0], [88.6, 1202.0], [88.7, 1203.0], [88.8, 1206.0], [88.9, 1208.0], [89.0, 1209.0], [89.1, 1211.0], [89.2, 1213.0], [89.3, 1215.0], [89.4, 1217.0], [89.5, 1218.0], [89.6, 1220.0], [89.7, 1222.0], [89.8, 1223.0], [89.9, 1228.0], [90.0, 1232.0], [90.1, 1236.0], [90.2, 1238.0], [90.3, 1240.0], [90.4, 1242.0], [90.5, 1245.0], [90.6, 1248.0], [90.7, 1253.0], [90.8, 1258.0], [90.9, 1260.0], [91.0, 1264.0], [91.1, 1267.0], [91.2, 1271.0], [91.3, 1278.0], [91.4, 1281.0], [91.5, 1287.0], [91.6, 1293.0], [91.7, 1296.0], [91.8, 1300.0], [91.9, 1302.0], [92.0, 1307.0], [92.1, 1313.0], [92.2, 1315.0], [92.3, 1324.0], [92.4, 1328.0], [92.5, 1331.0], [92.6, 1336.0], [92.7, 1338.0], [92.8, 1341.0], [92.9, 1348.0], [93.0, 1353.0], [93.1, 1359.0], [93.2, 1363.0], [93.3, 1366.0], [93.4, 1373.0], [93.5, 1378.0], [93.6, 1383.0], [93.7, 1386.0], [93.8, 1388.0], [93.9, 1391.0], [94.0, 1394.0], [94.1, 1399.0], [94.2, 1402.0], [94.3, 1409.0], [94.4, 1414.0], [94.5, 1418.0], [94.6, 1427.0], [94.7, 1430.0], [94.8, 1435.0], [94.9, 1445.0], [95.0, 1457.0], [95.1, 1464.0], [95.2, 1473.0], [95.3, 1482.0], [95.4, 1494.0], [95.5, 1513.0], [95.6, 1526.0], [95.7, 1565.0], [95.8, 1583.0], [95.9, 1605.0], [96.0, 1617.0], [96.1, 1651.0], [96.2, 1668.0], [96.3, 1700.0], [96.4, 1722.0], [96.5, 1767.0], [96.6, 1791.0], [96.7, 1816.0], [96.8, 1860.0], [96.9, 1874.0], [97.0, 1913.0], [97.1, 1960.0], [97.2, 1985.0], [97.3, 2023.0], [97.4, 2032.0], [97.5, 2054.0], [97.6, 2097.0], [97.7, 2123.0], [97.8, 2153.0], [97.9, 2195.0], [98.0, 2242.0], [98.1, 2281.0], [98.2, 2305.0], [98.3, 2314.0], [98.4, 2338.0], [98.5, 2349.0], [98.6, 2439.0], [98.7, 2571.0], [98.8, 2883.0], [98.9, 3123.0], [99.0, 3418.0], [99.1, 3762.0], [99.2, 3984.0], [99.3, 4147.0], [99.4, 4199.0], [99.5, 4323.0], [99.6, 4504.0], [99.7, 4563.0], [99.8, 4675.0], [99.9, 4763.0], [100.0, 5013.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1239.0, "series": [{"data": [[0.0, 8.0], [600.0, 713.0], [700.0, 972.0], [800.0, 1239.0], [900.0, 965.0], [1000.0, 758.0], [1100.0, 328.0], [1200.0, 206.0], [1300.0, 141.0], [1400.0, 82.0], [1500.0, 24.0], [1600.0, 27.0], [1700.0, 21.0], [1800.0, 19.0], [1900.0, 20.0], [2000.0, 21.0], [2100.0, 18.0], [2200.0, 13.0], [2300.0, 27.0], [2400.0, 5.0], [2500.0, 3.0], [2600.0, 2.0], [2700.0, 1.0], [2800.0, 4.0], [2900.0, 1.0], [3000.0, 2.0], [3100.0, 4.0], [3300.0, 2.0], [3400.0, 4.0], [3500.0, 1.0], [3700.0, 2.0], [3600.0, 2.0], [3800.0, 3.0], [3900.0, 2.0], [4000.0, 3.0], [4100.0, 9.0], [4200.0, 4.0], [4300.0, 5.0], [4500.0, 8.0], [4600.0, 8.0], [4400.0, 2.0], [4700.0, 4.0], [4800.0, 2.0], [4900.0, 2.0], [5000.0, 1.0], [100.0, 40.0], [200.0, 32.0], [300.0, 33.0], [400.0, 52.0], [500.0, 229.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 5000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 166.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5632.0, "series": [{"data": [[0.0, 166.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5632.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 276.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 40.561379310344776, "minX": 1.79683716E12, "maxY": 50.0, "series": [{"data": [[1.79683716E12, 40.561379310344776], [1.79683728E12, 49.39236111111112], [1.79683722E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683728E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 218.61538461538458, "minX": 1.0, "maxY": 2078.1, "series": [{"data": [[2.0, 1000.0], [3.0, 1016.0], [4.0, 1029.0], [5.0, 1033.0], [6.0, 1030.0], [7.0, 1055.0], [8.0, 1089.0], [9.0, 799.5], [10.0, 408.6], [11.0, 218.61538461538458], [12.0, 352.2], [13.0, 452.33333333333337], [14.0, 387.0909090909091], [15.0, 225.0], [16.0, 374.5333333333333], [17.0, 394.77777777777777], [18.0, 462.0], [19.0, 583.8333333333333], [20.0, 639.3333333333333], [21.0, 496.2352941176471], [22.0, 313.73333333333335], [23.0, 420.9], [24.0, 513.125], [25.0, 590.6363636363637], [26.0, 579.125], [27.0, 712.0], [28.0, 573.421052631579], [29.0, 498.6363636363637], [30.0, 700.8], [31.0, 706.875], [32.0, 826.3333333333334], [33.0, 905.6666666666666], [34.0, 1093.7142857142858], [35.0, 1131.3333333333333], [36.0, 1211.7142857142858], [37.0, 1165.125], [38.0, 1134.75], [39.0, 944.25], [40.0, 1374.3333333333333], [41.0, 1128.0], [42.0, 1202.0], [43.0, 1283.6666666666667], [44.0, 1463.0], [45.0, 871.0], [46.0, 1904.8], [47.0, 1729.5], [48.0, 2078.1], [49.0, 1796.0], [50.0, 962.9335305376725], [1.0, 970.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.671715508725796, 950.2169904511045]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2114.5833333333335, "minX": 1.79683716E12, "maxY": 454886.2, "series": [{"data": [[1.79683716E12, 98943.98333333334], [1.79683728E12, 275141.9666666667], [1.79683722E12, 454886.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683716E12, 2114.5833333333335], [1.79683728E12, 5880.0], [1.79683722E12, 9721.25]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683728E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 906.7572757275715, "minX": 1.79683716E12, "maxY": 1014.4355158730162, "series": [{"data": [[1.79683716E12, 971.4399999999999], [1.79683728E12, 1014.4355158730162], [1.79683722E12, 906.7572757275715]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683728E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 906.7296729672984, "minX": 1.79683716E12, "maxY": 1014.4211309523826, "series": [{"data": [[1.79683716E12, 971.3558620689655], [1.79683728E12, 1014.4211309523826], [1.79683722E12, 906.7296729672984]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683728E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683716E12, "maxY": 110.20689655172437, "series": [{"data": [[1.79683716E12, 110.20689655172437], [1.79683728E12, 0.0], [1.79683722E12, 20.236723672367198]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683728E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 26.0, "minX": 1.79683716E12, "maxY": 5013.0, "series": [{"data": [[1.79683716E12, 4953.0], [1.79683728E12, 5013.0], [1.79683722E12, 2646.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683716E12, 1337.7999999999997], [1.79683728E12, 1095.0], [1.79683722E12, 1280.1999999999998]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683716E12, 4521.320000000002], [1.79683728E12, 4439.669999999996], [1.79683722E12, 2288.5999999999985]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683716E12, 1950.699999999998], [1.79683728E12, 1147.8499999999974], [1.79683722E12, 1454.8999999999992]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683716E12, 26.0], [1.79683728E12, 596.0], [1.79683722E12, 426.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683716E12, 934.0], [1.79683728E12, 950.0], [1.79683722E12, 825.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683728E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 587.5, "minX": 3.0, "maxY": 4666.0, "series": [{"data": [[3.0, 1000.0], [7.0, 2990.0], [10.0, 1872.5], [11.0, 4666.0], [12.0, 1253.0], [15.0, 1325.0], [23.0, 891.0], [24.0, 1421.0], [26.0, 1192.0], [27.0, 1135.0], [29.0, 946.0], [30.0, 2003.0], [33.0, 1242.0], [35.0, 1235.0], [36.0, 1395.5], [37.0, 1040.0], [38.0, 1479.0], [41.0, 1021.0], [40.0, 1325.5], [42.0, 1014.5], [44.0, 1046.0], [45.0, 1016.0], [47.0, 984.0], [49.0, 1031.0], [48.0, 904.0], [50.0, 966.0], [51.0, 969.5], [52.0, 955.0], [53.0, 944.0], [55.0, 587.5], [54.0, 903.0], [56.0, 900.0], [57.0, 961.0], [58.0, 910.5], [59.0, 852.0], [61.0, 769.0], [60.0, 1065.5], [63.0, 801.0], [62.0, 808.0], [65.0, 747.5], [66.0, 769.0], [64.0, 841.5], [67.0, 773.0], [70.0, 792.5], [69.0, 800.0], [71.0, 718.0], [73.0, 736.0], [75.0, 725.0], [77.0, 812.0], [78.0, 730.0], [84.0, 658.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 84.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 587.5, "minX": 3.0, "maxY": 4666.0, "series": [{"data": [[3.0, 1000.0], [7.0, 2990.0], [10.0, 1872.5], [11.0, 4666.0], [12.0, 1253.0], [15.0, 1325.0], [23.0, 891.0], [24.0, 1421.0], [26.0, 1191.5], [27.0, 1135.0], [29.0, 946.0], [30.0, 2003.0], [33.0, 1242.0], [35.0, 1234.0], [36.0, 1395.5], [37.0, 1040.0], [38.0, 1479.0], [41.0, 1021.0], [40.0, 1325.5], [42.0, 1014.5], [44.0, 1046.0], [45.0, 1016.0], [47.0, 984.0], [49.0, 1031.0], [48.0, 904.0], [50.0, 966.0], [51.0, 969.5], [52.0, 954.5], [53.0, 944.0], [55.0, 587.5], [54.0, 903.0], [56.0, 900.0], [57.0, 961.0], [58.0, 910.5], [59.0, 852.0], [61.0, 769.0], [60.0, 1065.0], [63.0, 801.0], [62.0, 808.0], [65.0, 747.5], [66.0, 769.0], [64.0, 841.5], [67.0, 773.0], [70.0, 792.5], [69.0, 800.0], [71.0, 718.0], [73.0, 736.0], [75.0, 725.0], [77.0, 812.0], [78.0, 730.0], [84.0, 658.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 84.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 12.916666666666666, "minX": 1.79683716E12, "maxY": 55.53333333333333, "series": [{"data": [[1.79683716E12, 12.916666666666666], [1.79683728E12, 32.78333333333333], [1.79683722E12, 55.53333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683728E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 12.083333333333334, "minX": 1.79683716E12, "maxY": 55.55, "series": [{"data": [[1.79683716E12, 12.083333333333334], [1.79683728E12, 33.6], [1.79683722E12, 55.55]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683728E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 12.083333333333334, "minX": 1.79683716E12, "maxY": 55.55, "series": [{"data": [[1.79683716E12, 12.083333333333334], [1.79683728E12, 33.6], [1.79683722E12, 55.55]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683728E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 12.083333333333334, "minX": 1.79683716E12, "maxY": 55.55, "series": [{"data": [[1.79683716E12, 12.083333333333334], [1.79683728E12, 33.6], [1.79683722E12, 55.55]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683728E12, "title": "Total Transactions Per Second"}},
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

