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
        data: {"result": {"minY": 70.0, "minX": 0.0, "maxY": 2820.0, "series": [{"data": [[0.0, 70.0], [0.1, 97.0], [0.2, 119.0], [0.3, 134.0], [0.4, 146.0], [0.5, 159.0], [0.6, 173.0], [0.7, 188.0], [0.8, 202.0], [0.9, 215.0], [1.0, 231.0], [1.1, 242.0], [1.2, 252.0], [1.3, 272.0], [1.4, 291.0], [1.5, 324.0], [1.6, 354.0], [1.7, 384.0], [1.8, 401.0], [1.9, 413.0], [2.0, 420.0], [2.1, 427.0], [2.2, 434.0], [2.3, 440.0], [2.4, 452.0], [2.5, 465.0], [2.6, 471.0], [2.7, 479.0], [2.8, 497.0], [2.9, 501.0], [3.0, 521.0], [3.1, 529.0], [3.2, 532.0], [3.3, 534.0], [3.4, 538.0], [3.5, 540.0], [3.6, 544.0], [3.7, 551.0], [3.8, 555.0], [3.9, 562.0], [4.0, 563.0], [4.1, 565.0], [4.2, 568.0], [4.3, 570.0], [4.4, 573.0], [4.5, 575.0], [4.6, 576.0], [4.7, 577.0], [4.8, 579.0], [4.9, 581.0], [5.0, 583.0], [5.1, 585.0], [5.2, 587.0], [5.3, 588.0], [5.4, 589.0], [5.5, 590.0], [5.6, 592.0], [5.7, 593.0], [5.8, 594.0], [5.9, 594.0], [6.0, 596.0], [6.1, 597.0], [6.2, 598.0], [6.3, 598.0], [6.4, 599.0], [6.5, 600.0], [6.6, 600.0], [6.7, 601.0], [6.8, 602.0], [6.9, 604.0], [7.0, 606.0], [7.1, 607.0], [7.2, 607.0], [7.3, 608.0], [7.4, 609.0], [7.5, 610.0], [7.6, 610.0], [7.7, 611.0], [7.8, 612.0], [7.9, 613.0], [8.0, 614.0], [8.1, 615.0], [8.2, 615.0], [8.3, 615.0], [8.4, 616.0], [8.5, 616.0], [8.6, 617.0], [8.7, 617.0], [8.8, 618.0], [8.9, 618.0], [9.0, 619.0], [9.1, 620.0], [9.2, 621.0], [9.3, 621.0], [9.4, 622.0], [9.5, 623.0], [9.6, 623.0], [9.7, 624.0], [9.8, 625.0], [9.9, 625.0], [10.0, 626.0], [10.1, 627.0], [10.2, 627.0], [10.3, 628.0], [10.4, 629.0], [10.5, 629.0], [10.6, 630.0], [10.7, 631.0], [10.8, 632.0], [10.9, 633.0], [11.0, 634.0], [11.1, 634.0], [11.2, 635.0], [11.3, 636.0], [11.4, 637.0], [11.5, 638.0], [11.6, 638.0], [11.7, 640.0], [11.8, 640.0], [11.9, 641.0], [12.0, 642.0], [12.1, 642.0], [12.2, 644.0], [12.3, 644.0], [12.4, 644.0], [12.5, 645.0], [12.6, 646.0], [12.7, 646.0], [12.8, 647.0], [12.9, 647.0], [13.0, 647.0], [13.1, 648.0], [13.2, 648.0], [13.3, 649.0], [13.4, 650.0], [13.5, 651.0], [13.6, 651.0], [13.7, 651.0], [13.8, 652.0], [13.9, 652.0], [14.0, 653.0], [14.1, 653.0], [14.2, 653.0], [14.3, 654.0], [14.4, 655.0], [14.5, 655.0], [14.6, 657.0], [14.7, 657.0], [14.8, 658.0], [14.9, 658.0], [15.0, 659.0], [15.1, 659.0], [15.2, 660.0], [15.3, 661.0], [15.4, 661.0], [15.5, 662.0], [15.6, 663.0], [15.7, 663.0], [15.8, 664.0], [15.9, 665.0], [16.0, 666.0], [16.1, 667.0], [16.2, 667.0], [16.3, 668.0], [16.4, 669.0], [16.5, 669.0], [16.6, 670.0], [16.7, 671.0], [16.8, 672.0], [16.9, 672.0], [17.0, 672.0], [17.1, 673.0], [17.2, 674.0], [17.3, 675.0], [17.4, 675.0], [17.5, 675.0], [17.6, 676.0], [17.7, 677.0], [17.8, 677.0], [17.9, 678.0], [18.0, 679.0], [18.1, 679.0], [18.2, 680.0], [18.3, 680.0], [18.4, 682.0], [18.5, 683.0], [18.6, 683.0], [18.7, 683.0], [18.8, 684.0], [18.9, 685.0], [19.0, 685.0], [19.1, 686.0], [19.2, 688.0], [19.3, 688.0], [19.4, 689.0], [19.5, 689.0], [19.6, 690.0], [19.7, 690.0], [19.8, 690.0], [19.9, 691.0], [20.0, 691.0], [20.1, 692.0], [20.2, 692.0], [20.3, 693.0], [20.4, 694.0], [20.5, 694.0], [20.6, 695.0], [20.7, 695.0], [20.8, 696.0], [20.9, 697.0], [21.0, 698.0], [21.1, 698.0], [21.2, 699.0], [21.3, 699.0], [21.4, 700.0], [21.5, 701.0], [21.6, 702.0], [21.7, 702.0], [21.8, 703.0], [21.9, 703.0], [22.0, 704.0], [22.1, 705.0], [22.2, 706.0], [22.3, 706.0], [22.4, 707.0], [22.5, 708.0], [22.6, 708.0], [22.7, 709.0], [22.8, 710.0], [22.9, 711.0], [23.0, 711.0], [23.1, 712.0], [23.2, 712.0], [23.3, 713.0], [23.4, 713.0], [23.5, 714.0], [23.6, 714.0], [23.7, 715.0], [23.8, 715.0], [23.9, 716.0], [24.0, 717.0], [24.1, 717.0], [24.2, 718.0], [24.3, 719.0], [24.4, 719.0], [24.5, 720.0], [24.6, 721.0], [24.7, 721.0], [24.8, 722.0], [24.9, 722.0], [25.0, 723.0], [25.1, 724.0], [25.2, 724.0], [25.3, 724.0], [25.4, 725.0], [25.5, 725.0], [25.6, 726.0], [25.7, 727.0], [25.8, 727.0], [25.9, 728.0], [26.0, 728.0], [26.1, 729.0], [26.2, 729.0], [26.3, 730.0], [26.4, 730.0], [26.5, 731.0], [26.6, 731.0], [26.7, 731.0], [26.8, 732.0], [26.9, 733.0], [27.0, 733.0], [27.1, 734.0], [27.2, 734.0], [27.3, 735.0], [27.4, 735.0], [27.5, 736.0], [27.6, 737.0], [27.7, 738.0], [27.8, 738.0], [27.9, 738.0], [28.0, 739.0], [28.1, 740.0], [28.2, 740.0], [28.3, 741.0], [28.4, 741.0], [28.5, 742.0], [28.6, 742.0], [28.7, 742.0], [28.8, 743.0], [28.9, 743.0], [29.0, 744.0], [29.1, 744.0], [29.2, 744.0], [29.3, 745.0], [29.4, 745.0], [29.5, 746.0], [29.6, 746.0], [29.7, 747.0], [29.8, 748.0], [29.9, 748.0], [30.0, 749.0], [30.1, 749.0], [30.2, 750.0], [30.3, 750.0], [30.4, 751.0], [30.5, 751.0], [30.6, 751.0], [30.7, 752.0], [30.8, 752.0], [30.9, 752.0], [31.0, 753.0], [31.1, 754.0], [31.2, 754.0], [31.3, 754.0], [31.4, 755.0], [31.5, 755.0], [31.6, 756.0], [31.7, 756.0], [31.8, 756.0], [31.9, 757.0], [32.0, 757.0], [32.1, 758.0], [32.2, 758.0], [32.3, 759.0], [32.4, 759.0], [32.5, 760.0], [32.6, 760.0], [32.7, 760.0], [32.8, 761.0], [32.9, 761.0], [33.0, 762.0], [33.1, 762.0], [33.2, 762.0], [33.3, 763.0], [33.4, 763.0], [33.5, 764.0], [33.6, 764.0], [33.7, 764.0], [33.8, 764.0], [33.9, 765.0], [34.0, 765.0], [34.1, 765.0], [34.2, 766.0], [34.3, 766.0], [34.4, 767.0], [34.5, 767.0], [34.6, 767.0], [34.7, 768.0], [34.8, 768.0], [34.9, 769.0], [35.0, 769.0], [35.1, 770.0], [35.2, 770.0], [35.3, 770.0], [35.4, 771.0], [35.5, 771.0], [35.6, 772.0], [35.7, 772.0], [35.8, 772.0], [35.9, 773.0], [36.0, 774.0], [36.1, 774.0], [36.2, 775.0], [36.3, 775.0], [36.4, 776.0], [36.5, 776.0], [36.6, 776.0], [36.7, 777.0], [36.8, 777.0], [36.9, 778.0], [37.0, 778.0], [37.1, 778.0], [37.2, 779.0], [37.3, 779.0], [37.4, 780.0], [37.5, 780.0], [37.6, 780.0], [37.7, 781.0], [37.8, 781.0], [37.9, 781.0], [38.0, 782.0], [38.1, 782.0], [38.2, 783.0], [38.3, 783.0], [38.4, 784.0], [38.5, 784.0], [38.6, 784.0], [38.7, 785.0], [38.8, 785.0], [38.9, 785.0], [39.0, 786.0], [39.1, 786.0], [39.2, 787.0], [39.3, 787.0], [39.4, 787.0], [39.5, 788.0], [39.6, 789.0], [39.7, 789.0], [39.8, 790.0], [39.9, 790.0], [40.0, 790.0], [40.1, 791.0], [40.2, 791.0], [40.3, 792.0], [40.4, 792.0], [40.5, 793.0], [40.6, 793.0], [40.7, 794.0], [40.8, 794.0], [40.9, 794.0], [41.0, 795.0], [41.1, 795.0], [41.2, 796.0], [41.3, 796.0], [41.4, 796.0], [41.5, 797.0], [41.6, 797.0], [41.7, 798.0], [41.8, 798.0], [41.9, 798.0], [42.0, 799.0], [42.1, 799.0], [42.2, 799.0], [42.3, 800.0], [42.4, 801.0], [42.5, 801.0], [42.6, 801.0], [42.7, 801.0], [42.8, 802.0], [42.9, 802.0], [43.0, 802.0], [43.1, 803.0], [43.2, 803.0], [43.3, 804.0], [43.4, 805.0], [43.5, 805.0], [43.6, 806.0], [43.7, 807.0], [43.8, 807.0], [43.9, 808.0], [44.0, 808.0], [44.1, 809.0], [44.2, 809.0], [44.3, 810.0], [44.4, 810.0], [44.5, 811.0], [44.6, 811.0], [44.7, 812.0], [44.8, 812.0], [44.9, 813.0], [45.0, 813.0], [45.1, 814.0], [45.2, 814.0], [45.3, 814.0], [45.4, 815.0], [45.5, 815.0], [45.6, 816.0], [45.7, 816.0], [45.8, 817.0], [45.9, 818.0], [46.0, 818.0], [46.1, 819.0], [46.2, 819.0], [46.3, 819.0], [46.4, 820.0], [46.5, 821.0], [46.6, 823.0], [46.7, 823.0], [46.8, 824.0], [46.9, 824.0], [47.0, 825.0], [47.1, 825.0], [47.2, 826.0], [47.3, 826.0], [47.4, 827.0], [47.5, 828.0], [47.6, 828.0], [47.7, 828.0], [47.8, 829.0], [47.9, 829.0], [48.0, 830.0], [48.1, 830.0], [48.2, 830.0], [48.3, 831.0], [48.4, 831.0], [48.5, 831.0], [48.6, 832.0], [48.7, 832.0], [48.8, 833.0], [48.9, 833.0], [49.0, 834.0], [49.1, 834.0], [49.2, 835.0], [49.3, 835.0], [49.4, 835.0], [49.5, 836.0], [49.6, 836.0], [49.7, 837.0], [49.8, 837.0], [49.9, 837.0], [50.0, 838.0], [50.1, 838.0], [50.2, 839.0], [50.3, 839.0], [50.4, 839.0], [50.5, 839.0], [50.6, 840.0], [50.7, 841.0], [50.8, 842.0], [50.9, 842.0], [51.0, 842.0], [51.1, 843.0], [51.2, 843.0], [51.3, 844.0], [51.4, 844.0], [51.5, 844.0], [51.6, 845.0], [51.7, 845.0], [51.8, 845.0], [51.9, 846.0], [52.0, 846.0], [52.1, 846.0], [52.2, 847.0], [52.3, 847.0], [52.4, 848.0], [52.5, 848.0], [52.6, 848.0], [52.7, 849.0], [52.8, 850.0], [52.9, 850.0], [53.0, 851.0], [53.1, 851.0], [53.2, 852.0], [53.3, 852.0], [53.4, 852.0], [53.5, 852.0], [53.6, 853.0], [53.7, 853.0], [53.8, 854.0], [53.9, 854.0], [54.0, 854.0], [54.1, 855.0], [54.2, 855.0], [54.3, 855.0], [54.4, 856.0], [54.5, 857.0], [54.6, 857.0], [54.7, 857.0], [54.8, 858.0], [54.9, 859.0], [55.0, 859.0], [55.1, 859.0], [55.2, 859.0], [55.3, 860.0], [55.4, 860.0], [55.5, 861.0], [55.6, 862.0], [55.7, 862.0], [55.8, 863.0], [55.9, 864.0], [56.0, 864.0], [56.1, 865.0], [56.2, 865.0], [56.3, 866.0], [56.4, 866.0], [56.5, 867.0], [56.6, 867.0], [56.7, 868.0], [56.8, 869.0], [56.9, 869.0], [57.0, 869.0], [57.1, 870.0], [57.2, 871.0], [57.3, 871.0], [57.4, 871.0], [57.5, 872.0], [57.6, 872.0], [57.7, 873.0], [57.8, 873.0], [57.9, 874.0], [58.0, 875.0], [58.1, 875.0], [58.2, 875.0], [58.3, 876.0], [58.4, 876.0], [58.5, 876.0], [58.6, 877.0], [58.7, 877.0], [58.8, 878.0], [58.9, 878.0], [59.0, 879.0], [59.1, 879.0], [59.2, 880.0], [59.3, 880.0], [59.4, 881.0], [59.5, 882.0], [59.6, 882.0], [59.7, 883.0], [59.8, 884.0], [59.9, 885.0], [60.0, 885.0], [60.1, 886.0], [60.2, 887.0], [60.3, 887.0], [60.4, 888.0], [60.5, 889.0], [60.6, 889.0], [60.7, 890.0], [60.8, 890.0], [60.9, 891.0], [61.0, 892.0], [61.1, 893.0], [61.2, 893.0], [61.3, 894.0], [61.4, 895.0], [61.5, 896.0], [61.6, 896.0], [61.7, 897.0], [61.8, 898.0], [61.9, 898.0], [62.0, 899.0], [62.1, 899.0], [62.2, 900.0], [62.3, 901.0], [62.4, 901.0], [62.5, 902.0], [62.6, 902.0], [62.7, 903.0], [62.8, 904.0], [62.9, 904.0], [63.0, 905.0], [63.1, 905.0], [63.2, 906.0], [63.3, 906.0], [63.4, 907.0], [63.5, 907.0], [63.6, 908.0], [63.7, 909.0], [63.8, 909.0], [63.9, 910.0], [64.0, 910.0], [64.1, 911.0], [64.2, 911.0], [64.3, 912.0], [64.4, 913.0], [64.5, 913.0], [64.6, 914.0], [64.7, 914.0], [64.8, 915.0], [64.9, 915.0], [65.0, 915.0], [65.1, 916.0], [65.2, 916.0], [65.3, 917.0], [65.4, 917.0], [65.5, 918.0], [65.6, 918.0], [65.7, 919.0], [65.8, 919.0], [65.9, 920.0], [66.0, 921.0], [66.1, 921.0], [66.2, 922.0], [66.3, 923.0], [66.4, 923.0], [66.5, 924.0], [66.6, 925.0], [66.7, 925.0], [66.8, 925.0], [66.9, 926.0], [67.0, 926.0], [67.1, 927.0], [67.2, 927.0], [67.3, 927.0], [67.4, 928.0], [67.5, 928.0], [67.6, 929.0], [67.7, 929.0], [67.8, 930.0], [67.9, 930.0], [68.0, 931.0], [68.1, 932.0], [68.2, 932.0], [68.3, 933.0], [68.4, 933.0], [68.5, 934.0], [68.6, 934.0], [68.7, 935.0], [68.8, 935.0], [68.9, 935.0], [69.0, 936.0], [69.1, 937.0], [69.2, 937.0], [69.3, 938.0], [69.4, 939.0], [69.5, 939.0], [69.6, 940.0], [69.7, 940.0], [69.8, 941.0], [69.9, 941.0], [70.0, 942.0], [70.1, 942.0], [70.2, 943.0], [70.3, 943.0], [70.4, 943.0], [70.5, 944.0], [70.6, 944.0], [70.7, 944.0], [70.8, 945.0], [70.9, 945.0], [71.0, 946.0], [71.1, 946.0], [71.2, 947.0], [71.3, 947.0], [71.4, 948.0], [71.5, 948.0], [71.6, 949.0], [71.7, 949.0], [71.8, 950.0], [71.9, 951.0], [72.0, 952.0], [72.1, 953.0], [72.2, 953.0], [72.3, 954.0], [72.4, 955.0], [72.5, 956.0], [72.6, 957.0], [72.7, 958.0], [72.8, 959.0], [72.9, 960.0], [73.0, 961.0], [73.1, 962.0], [73.2, 963.0], [73.3, 965.0], [73.4, 966.0], [73.5, 967.0], [73.6, 968.0], [73.7, 970.0], [73.8, 971.0], [73.9, 973.0], [74.0, 974.0], [74.1, 974.0], [74.2, 975.0], [74.3, 976.0], [74.4, 977.0], [74.5, 978.0], [74.6, 979.0], [74.7, 979.0], [74.8, 980.0], [74.9, 980.0], [75.0, 981.0], [75.1, 982.0], [75.2, 982.0], [75.3, 983.0], [75.4, 984.0], [75.5, 985.0], [75.6, 985.0], [75.7, 986.0], [75.8, 987.0], [75.9, 988.0], [76.0, 989.0], [76.1, 990.0], [76.2, 991.0], [76.3, 992.0], [76.4, 993.0], [76.5, 994.0], [76.6, 995.0], [76.7, 996.0], [76.8, 997.0], [76.9, 998.0], [77.0, 1000.0], [77.1, 1001.0], [77.2, 1004.0], [77.3, 1005.0], [77.4, 1007.0], [77.5, 1008.0], [77.6, 1009.0], [77.7, 1010.0], [77.8, 1011.0], [77.9, 1012.0], [78.0, 1013.0], [78.1, 1014.0], [78.2, 1015.0], [78.3, 1016.0], [78.4, 1017.0], [78.5, 1018.0], [78.6, 1019.0], [78.7, 1021.0], [78.8, 1022.0], [78.9, 1023.0], [79.0, 1023.0], [79.1, 1024.0], [79.2, 1026.0], [79.3, 1026.0], [79.4, 1027.0], [79.5, 1028.0], [79.6, 1030.0], [79.7, 1031.0], [79.8, 1031.0], [79.9, 1033.0], [80.0, 1034.0], [80.1, 1035.0], [80.2, 1035.0], [80.3, 1037.0], [80.4, 1037.0], [80.5, 1039.0], [80.6, 1040.0], [80.7, 1042.0], [80.8, 1042.0], [80.9, 1044.0], [81.0, 1046.0], [81.1, 1047.0], [81.2, 1048.0], [81.3, 1049.0], [81.4, 1050.0], [81.5, 1051.0], [81.6, 1052.0], [81.7, 1053.0], [81.8, 1054.0], [81.9, 1056.0], [82.0, 1057.0], [82.1, 1058.0], [82.2, 1060.0], [82.3, 1061.0], [82.4, 1062.0], [82.5, 1063.0], [82.6, 1064.0], [82.7, 1066.0], [82.8, 1067.0], [82.9, 1069.0], [83.0, 1071.0], [83.1, 1072.0], [83.2, 1073.0], [83.3, 1076.0], [83.4, 1077.0], [83.5, 1082.0], [83.6, 1086.0], [83.7, 1088.0], [83.8, 1090.0], [83.9, 1093.0], [84.0, 1095.0], [84.1, 1098.0], [84.2, 1101.0], [84.3, 1104.0], [84.4, 1106.0], [84.5, 1107.0], [84.6, 1109.0], [84.7, 1112.0], [84.8, 1114.0], [84.9, 1115.0], [85.0, 1116.0], [85.1, 1117.0], [85.2, 1118.0], [85.3, 1119.0], [85.4, 1120.0], [85.5, 1121.0], [85.6, 1122.0], [85.7, 1124.0], [85.8, 1126.0], [85.9, 1127.0], [86.0, 1129.0], [86.1, 1130.0], [86.2, 1132.0], [86.3, 1135.0], [86.4, 1136.0], [86.5, 1138.0], [86.6, 1142.0], [86.7, 1144.0], [86.8, 1145.0], [86.9, 1146.0], [87.0, 1149.0], [87.1, 1155.0], [87.2, 1158.0], [87.3, 1162.0], [87.4, 1168.0], [87.5, 1170.0], [87.6, 1174.0], [87.7, 1180.0], [87.8, 1182.0], [87.9, 1187.0], [88.0, 1191.0], [88.1, 1194.0], [88.2, 1197.0], [88.3, 1199.0], [88.4, 1204.0], [88.5, 1207.0], [88.6, 1209.0], [88.7, 1213.0], [88.8, 1217.0], [88.9, 1219.0], [89.0, 1224.0], [89.1, 1227.0], [89.2, 1231.0], [89.3, 1236.0], [89.4, 1242.0], [89.5, 1245.0], [89.6, 1250.0], [89.7, 1254.0], [89.8, 1259.0], [89.9, 1270.0], [90.0, 1281.0], [90.1, 1286.0], [90.2, 1291.0], [90.3, 1298.0], [90.4, 1309.0], [90.5, 1315.0], [90.6, 1332.0], [90.7, 1338.0], [90.8, 1344.0], [90.9, 1348.0], [91.0, 1357.0], [91.1, 1362.0], [91.2, 1368.0], [91.3, 1372.0], [91.4, 1379.0], [91.5, 1386.0], [91.6, 1390.0], [91.7, 1394.0], [91.8, 1397.0], [91.9, 1400.0], [92.0, 1401.0], [92.1, 1403.0], [92.2, 1404.0], [92.3, 1405.0], [92.4, 1411.0], [92.5, 1417.0], [92.6, 1421.0], [92.7, 1425.0], [92.8, 1431.0], [92.9, 1436.0], [93.0, 1442.0], [93.1, 1446.0], [93.2, 1452.0], [93.3, 1457.0], [93.4, 1462.0], [93.5, 1464.0], [93.6, 1466.0], [93.7, 1469.0], [93.8, 1473.0], [93.9, 1475.0], [94.0, 1478.0], [94.1, 1480.0], [94.2, 1486.0], [94.3, 1490.0], [94.4, 1498.0], [94.5, 1506.0], [94.6, 1509.0], [94.7, 1514.0], [94.8, 1524.0], [94.9, 1528.0], [95.0, 1533.0], [95.1, 1535.0], [95.2, 1542.0], [95.3, 1551.0], [95.4, 1555.0], [95.5, 1562.0], [95.6, 1570.0], [95.7, 1577.0], [95.8, 1591.0], [95.9, 1597.0], [96.0, 1608.0], [96.1, 1611.0], [96.2, 1617.0], [96.3, 1624.0], [96.4, 1633.0], [96.5, 1656.0], [96.6, 1672.0], [96.7, 1684.0], [96.8, 1692.0], [96.9, 1697.0], [97.0, 1704.0], [97.1, 1713.0], [97.2, 1715.0], [97.3, 1720.0], [97.4, 1729.0], [97.5, 1739.0], [97.6, 1747.0], [97.7, 1754.0], [97.8, 1758.0], [97.9, 1762.0], [98.0, 1767.0], [98.1, 1776.0], [98.2, 1785.0], [98.3, 1798.0], [98.4, 1807.0], [98.5, 1823.0], [98.6, 1858.0], [98.7, 1899.0], [98.8, 1912.0], [98.9, 1930.0], [99.0, 1943.0], [99.1, 1963.0], [99.2, 2007.0], [99.3, 2039.0], [99.4, 2102.0], [99.5, 2118.0], [99.6, 2160.0], [99.7, 2169.0], [99.8, 2219.0], [99.9, 2356.0], [100.0, 2820.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1341.0, "series": [{"data": [[0.0, 8.0], [600.0, 961.0], [700.0, 1341.0], [800.0, 1282.0], [900.0, 955.0], [1000.0, 462.0], [1100.0, 268.0], [1200.0, 130.0], [1300.0, 98.0], [1400.0, 166.0], [1500.0, 97.0], [100.0, 43.0], [1600.0, 64.0], [1700.0, 90.0], [1800.0, 25.0], [1900.0, 31.0], [2000.0, 13.0], [2100.0, 24.0], [2200.0, 8.0], [2300.0, 2.0], [2400.0, 3.0], [2500.0, 1.0], [2800.0, 1.0], [200.0, 40.0], [300.0, 24.0], [400.0, 69.0], [500.0, 231.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 186.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5892.0, "series": [{"data": [[0.0, 186.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5892.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 359.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.709426229508196, "minX": 1.7968359E12, "maxY": 50.0, "series": [{"data": [[1.7968359E12, 46.709426229508196], [1.79683602E12, 47.953255425709514], [1.79683596E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683602E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 194.72727272727275, "minX": 1.0, "maxY": 948.6999999999999, "series": [{"data": [[2.0, 833.0], [3.0, 808.0], [4.0, 809.0], [5.0, 821.0], [6.0, 822.0], [7.0, 823.0], [8.0, 478.0], [9.0, 453.0], [10.0, 581.9166666666666], [11.0, 194.72727272727275], [12.0, 205.46153846153845], [13.0, 334.0], [14.0, 320.2857142857143], [15.0, 410.0], [16.0, 523.6666666666666], [17.0, 375.33333333333337], [18.0, 278.7], [19.0, 301.00000000000006], [20.0, 321.0], [21.0, 361.33333333333337], [22.0, 498.6], [23.0, 543.8888888888888], [24.0, 554.9166666666667], [25.0, 470.375], [26.0, 553.3333333333334], [27.0, 553.5454545454545], [28.0, 556.875], [29.0, 583.8571428571429], [30.0, 752.875], [31.0, 776.2857142857142], [32.0, 811.1111111111111], [33.0, 948.6999999999999], [34.0, 715.9090909090909], [35.0, 677.8], [36.0, 797.9090909090908], [37.0, 724.8000000000001], [38.0, 554.8124999999999], [39.0, 498.56249999999994], [40.0, 617.0769230769231], [41.0, 559.4615384615385], [42.0, 682.8888888888889], [43.0, 686.6], [44.0, 714.0000000000001], [45.0, 702.3636363636364], [46.0, 715.2857142857143], [47.0, 666.8], [48.0, 714.0000000000001], [49.0, 709.3749999999999], [50.0, 921.0987468671688], [1.0, 816.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.562218424731824, 895.7143079074062]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1747.0833333333333, "minX": 1.7968359E12, "maxY": 463746.3333333333, "series": [{"data": [[1.7968359E12, 333004.5], [1.79683602E12, 81749.88333333333], [1.79683596E12, 463746.3333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968359E12, 7116.666666666667], [1.79683602E12, 1747.0833333333333], [1.79683596E12, 9910.833333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683602E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 837.1819699499171, "minX": 1.7968359E12, "maxY": 926.8942622950825, "series": [{"data": [[1.7968359E12, 926.8942622950825], [1.79683602E12, 837.1819699499171], [1.79683596E12, 883.6430253090036]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683602E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 837.1752921535883, "minX": 1.7968359E12, "maxY": 926.8434426229485, "series": [{"data": [[1.7968359E12, 926.8434426229485], [1.79683602E12, 837.1752921535883], [1.79683596E12, 883.6253678634475]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683602E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968359E12, "maxY": 18.45526780459092, "series": [{"data": [[1.7968359E12, 11.90122950819673], [1.79683602E12, 0.0], [1.79683596E12, 18.45526780459092]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683602E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 70.0, "minX": 1.7968359E12, "maxY": 2820.0, "series": [{"data": [[1.7968359E12, 2820.0], [1.79683602E12, 1114.0], [1.79683596E12, 2569.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968359E12, 1533.8000000000002], [1.79683602E12, 976.0], [1.79683596E12, 1108.1999999999998]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968359E12, 2020.130000000001], [1.79683602E12, 1033.0], [1.79683596E12, 1863.079999999998]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968359E12, 1728.0], [1.79683602E12, 994.0], [1.79683596E12, 1357.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968359E12, 70.0], [1.79683602E12, 562.0], [1.79683596E12, 562.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968359E12, 826.0], [1.79683602E12, 866.0], [1.79683596E12, 838.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683602E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 108.0, "minX": 3.0, "maxY": 1802.0, "series": [{"data": [[3.0, 108.0], [11.0, 823.0], [22.0, 1265.5], [23.0, 1754.0], [24.0, 1722.0], [28.0, 1466.5], [29.0, 1802.0], [30.0, 1501.5], [32.0, 1353.5], [33.0, 1426.0], [35.0, 1354.5], [34.0, 1056.0], [36.0, 1569.0], [37.0, 1132.0], [38.0, 696.5], [39.0, 1693.0], [40.0, 489.0], [41.0, 1242.0], [42.0, 1245.5], [43.0, 1018.0], [44.0, 1192.0], [45.0, 1064.0], [47.0, 886.0], [46.0, 1073.5], [49.0, 893.0], [48.0, 936.5], [50.0, 946.0], [51.0, 923.0], [52.0, 916.0], [53.0, 939.0], [55.0, 808.0], [54.0, 931.0], [56.0, 850.5], [57.0, 938.0], [59.0, 659.0], [58.0, 845.0], [60.0, 770.5], [61.0, 847.0], [63.0, 865.0], [62.0, 771.5], [65.0, 784.0], [66.0, 703.0], [64.0, 800.0], [67.0, 760.5], [71.0, 709.0], [69.0, 780.5], [70.0, 831.5], [72.0, 688.5], [75.0, 740.0], [74.0, 692.5], [73.0, 802.0], [77.0, 858.0], [81.0, 736.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 81.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 108.0, "minX": 3.0, "maxY": 1801.5, "series": [{"data": [[3.0, 108.0], [11.0, 823.0], [22.0, 1265.5], [23.0, 1754.0], [24.0, 1722.0], [28.0, 1466.5], [29.0, 1801.5], [30.0, 1501.5], [32.0, 1353.5], [33.0, 1426.0], [35.0, 1354.5], [34.0, 1056.0], [36.0, 1569.0], [37.0, 1132.0], [38.0, 696.5], [39.0, 1693.0], [40.0, 489.0], [41.0, 1242.0], [42.0, 1245.5], [43.0, 1018.0], [44.0, 1192.0], [45.0, 1064.0], [47.0, 886.0], [46.0, 1073.5], [49.0, 893.0], [48.0, 936.5], [50.0, 946.0], [51.0, 923.0], [52.0, 916.0], [53.0, 939.0], [55.0, 808.0], [54.0, 931.0], [56.0, 850.5], [57.0, 937.0], [59.0, 659.0], [58.0, 845.0], [60.0, 770.5], [61.0, 847.0], [63.0, 865.0], [62.0, 771.5], [65.0, 784.0], [66.0, 703.0], [64.0, 800.0], [67.0, 760.5], [71.0, 709.0], [69.0, 780.5], [70.0, 831.5], [72.0, 688.5], [75.0, 740.0], [74.0, 692.5], [73.0, 802.0], [77.0, 858.0], [81.0, 736.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 81.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 9.15, "minX": 1.7968359E12, "maxY": 56.63333333333333, "series": [{"data": [[1.7968359E12, 41.5], [1.79683602E12, 9.15], [1.79683596E12, 56.63333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683602E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 9.983333333333333, "minX": 1.7968359E12, "maxY": 56.63333333333333, "series": [{"data": [[1.7968359E12, 40.666666666666664], [1.79683602E12, 9.983333333333333], [1.79683596E12, 56.63333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683602E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 9.983333333333333, "minX": 1.7968359E12, "maxY": 56.63333333333333, "series": [{"data": [[1.7968359E12, 40.666666666666664], [1.79683602E12, 9.983333333333333], [1.79683596E12, 56.63333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683602E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 9.983333333333333, "minX": 1.7968359E12, "maxY": 56.63333333333333, "series": [{"data": [[1.7968359E12, 40.666666666666664], [1.79683602E12, 9.983333333333333], [1.79683596E12, 56.63333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683602E12, "title": "Total Transactions Per Second"}},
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

